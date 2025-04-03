import { useQuery } from '@tanstack/react-query'
import { useEffect, useMemo, useState } from 'react'
import { QUERY_KEYS } from '../utils/constants'
import CommonTable from '@/components/common/Table'
import { DataTablePagination } from '@/components/ui/table-pagination'
import { getCoreRowModel, getExpandedRowModel, getFacetedRowModel, getFacetedUniqueValues, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table'
import { toastError } from '@/utils/toast.utils'
import { Chip } from '@/components/ui/chip'
import { Button } from '@/components/ui/button'
import { Info, Pencil, Plus, SquareMinus, SquarePlus } from 'lucide-react'
import RowDetailsModal from '@/components/common/RowDetailsModal'
import CatLoader from '@/components/loaders/CatLoader'
import { getAllQuestionTopics } from '@/services/questionTopics.services'

const getBaseTopicObject = (topic) => {
  return ({
    topic_id: topic.topic_id,
    created_at: topic.created_at,
    updated_at: topic.updated_at,
    created_by: topic.created_by,
    updated_by: topic.updated_by,
    topic_name: topic.topic_name,
    topic_description: topic.topic_description,
    status: topic.status,
    parent_topic_id: topic.parent_topic_id,
    parent_topic_name: topic.parent_topic_name,
  })
}

const TopicTable = ({ setSelectedTopic, setIsTopicEdit, setShowTopicForm }) => {

  const [selectedRawData, setSelectedRawData] = useState()
  const [expanded, setExpanded] = useState({});

  const { data: topics, isLoading: topicsLoading, error: topicsError } = useQuery({
    queryKey: QUERY_KEYS.TOPICS,
    queryFn: getAllQuestionTopics
  })

  useEffect(() => {
    if (topicsError) {
      toastError(`Error while fetching topics`, topicsError)
    }
  }, [topicsError])

  const OrganizedTopics = useMemo(() => {
    if (!topics?.data) return [];

    // Step 1: Filter and sort topics
    const topicsResult = topics.data.result

    // Step 2: Create a map of all topics for easy reference (first pass)
    const topicsMap = new Map();

    topicsResult.forEach((topic) => {
      const baseObject = {
        ...getBaseTopicObject(topic),
        children: [], // Initialize children array
      };
      topicsMap.set(topic.topic_id, baseObject);
    });

    // Step 3: Resolve parent-child relationships (second pass)
    topicsResult.forEach((topic) => {
      const parentTopicId = topic.parent_topic_id;
      if (parentTopicId && topicsMap.has(parentTopicId)) {
        // Append current topic to its parent's children array
        topicsMap.get(parentTopicId).children.push(topicsMap.get(topic.topic_id));
      }
    });

    // Step 4: Extract top-level topics (topics with no parent)
    const result = Array.from(topicsMap.values()).filter((topic) => !topic.parent_topic_id);

    return result
  }, [topics]);

  const handleInfoClick = (row) => {
    setSelectedRawData(row)
  }

  const handleEdit = (row) => {
    setSelectedTopic(row)
    setIsTopicEdit(true)
    setShowTopicForm(true)
  }

  const handleAddSubTopic = (data) => {
    setShowTopicForm(true);
    setSelectedTopic({ parent_topic_id: data.topic_id });
  }

  const columns = useMemo(() => [
    {
      header: "Topic Name",
      accessorKey: "topic_name",
      cell: ({ cell, row }) => {
        return (
          <div className="flex gap-1 items-center w-full" style={{ paddingLeft: `${row.depth * 2}rem` }}>
            <div className='w-10 flex justify-center'>
              {row.getCanExpand() && (
                <Button
                  type="button"
                  className=""
                  variant="none"
                  onClick={row.getToggleExpandedHandler()}
                >
                  {row.getIsExpanded() ? <SquareMinus size={18} /> : <SquarePlus size={18} />}
                </Button>
              )
              }
            </div>
            <span>{cell.getValue()}</span>
          </div>
        )
      },
      enableSorting: false,
    },
    {
      header: "Topic Description",
      accessorKey: "topic_description",
    },
    {
      header: "Parent Topic",
      accessorKey: "parent_topic_id",
      cell: ({ cell }) => (
        <>{cell.row.original.parent_topic_name}</>
      )
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: ({ cell }) => (
        cell?.getValue() === 'active' ? (
          <Chip className='gap-1' variant='light' color='green' radius='md' size='sm' border='none'><span>Active</span></Chip>
        ) : (
          <Chip className='gap-1' variant='light' color='red' radius='md' size='sm' border='none'><span>Inactive</span></Chip>
        )

      ),
    },
    {
      id: "add-sub-topic",
      header: "Sub Topic",
      cell: ({ cell }) => {
        return (
          <div className="flex items-center gap-0.5">
            <Button size='icon' type='button' variant="ghost" className="rounded-full text-blue-500 dark:text-blue-500 hover:bg-blue-100 hover:dark:bg-blue-950 hover:text-blue-600 hover:dark:text-blue-400" onClick={() => handleAddSubTopic(cell.row.original)}>
              <Plus size={16} />
            </Button>
          </div>
        );
      },
      enableSorting: false,
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ cell, row }) => (
        <div>
          <Button size='icon' type='button' variant="ghost" className="rounded-full text-indigo-500 dark:text-indigo-700 hover:bg-indigo-500/20 dark:hover:bg-indigo-700/20 hover:text-indigo-600 dark:hover:text-indigo-600" onClick={() => handleInfoClick(row?.original)}>
            <Info size={16} />
          </Button>
          <Button size='icon' type='button' variant="ghost" className="rounded-full text-green-500 dark:text-green-700 hover:bg-green-500/20 dark:hover:bg-green-700/20 hover:text-green-600 dark:hover:text-green-600" onClick={() => handleEdit(row?.original)}>
            <Pencil size={16} />
          </Button>
        </div>
      ),
    },
  ], []);

  console.log("OrganizedTopics", OrganizedTopics)

  const tableInstance = useReactTable({
    columns,
    state: { expanded },
    onExpandedChange: setExpanded,
    getSubRows: (row) => row.children || [],
    data: OrganizedTopics || [],
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    autoResetPageIndex: false,
    autoResetExpanded: false,
  });

  return (
    <div className="space-y-2">
      {(topicsLoading) ? <div className="flex justify-center items-center"><CatLoader /></div> :
        <>
          <RowDetailsModal title={"Topic Details"} data={selectedRawData} isOpen={!!selectedRawData} onClose={setSelectedRawData} />
          <CommonTable table={tableInstance} />
        </>}
    </div>
  )
}

export default TopicTable
