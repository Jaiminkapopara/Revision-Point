"use client"

import { getActivePaperCategories, getPaperCategoryByPaperType } from "@/services/paperCategories.services"
import { getActivePaperGroups } from "@/services/paperGroups.services"
import { toastError } from "@/utils/toast.utils"
import { useQuery } from "@tanstack/react-query"
import { useEffect, useState } from "react"
import { QUERY_KEYS as PAPER_CATEGORIES_QUERY_KEYS } from '@/app/admin/paper-categories/utils/constants'
import { QUERY_KEYS as PAPER_GROUPS_QUERY_KEYS } from '@/app/admin/paper-groups/utils/constants'
import PaperCard from "@/components/PaperCard"
import Link from "next/link"
import { ChevronsRight } from "lucide-react"
import { useParams } from "next/navigation"
import { PAPER_TYPES_OBJECT } from "@/utils/constants/common-constants"
import ShareButton from "@/components/share/ShareButton"
import { SHARE_RESOURCE_TYPES } from "@/utils/constants/share-constants"

export default function Page() {

  const { categoryId } = useParams()

  const [currentCategory, setCurrentCategory] = useState(null)

  const { data: activePaperCategories, isLoading: activePaperCategoriesLoading, error: activePaperCategoriesError } = useQuery({
    queryKey: PAPER_CATEGORIES_QUERY_KEYS.PAPER_CATEGORY_BY_PAPER_TYPE(PAPER_TYPES_OBJECT.assessment),
    queryFn: () => getPaperCategoryByPaperType({ paperType: PAPER_TYPES_OBJECT.assessment }),
    select: data => data.data.result
  })

  const { data: paperGroups, isLoading: paperGroupLoading, error: paperGroupError } = useQuery({
    queryKey: PAPER_GROUPS_QUERY_KEYS.ACTIVE_PAPER_GROUPS,
    queryFn: getActivePaperGroups,
    select: data => data.data.result
  })

  useEffect(() => {
    if (activePaperCategoriesError) {
      toastError(`Error while fetching active paper categories`, activePaperCategoriesError)
    }
    if (paperGroupError) {
      toastError(`Error while fetching active paper groups`, paperGroupError)
    }
  }, [activePaperCategoriesError, paperGroupError])

  useEffect(() => {
    if (activePaperCategories) {
      setCurrentCategory(activePaperCategories.find(category => category.paper_category_id === categoryId))
    }
  }, [activePaperCategories, categoryId])

  if (!currentCategory) return <div className="flex items-center justify-center">
    <h1 className="text-2xl font-semibold">
      Papers Not Found
    </h1>
  </div>

  return (
    <main className="">
      <div className="flex flex-col items-center justify-center w-full max-w-7xl mx-auto md:p-10 p-5">
        <div className="flex flex-col justify-center gap-4 w-full">
          <div className="flex items-center justify-between gap-4 w-full">
            <div className="bg-uppercase text-2xl font-semibold">{currentCategory.paper_category_title}</div>
            <ShareButton
              display="button"
              size="sm"
              resourceType={SHARE_RESOURCE_TYPES.PAPER_CATEGORY}
              resourceId={currentCategory.paper_category_id}
              title={currentCategory.paper_category_title}
              subtitle={currentCategory.paper_category_description}
              label="Share"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3  gap-4 w-full p-6 bg-muted/30 rounded-4xl">
            {paperGroups?.filter(paperGroup => paperGroup.paper_category_id === currentCategory.paper_category_id)?.map((item) => (
              <PaperCard
                key={item.paper_group_id}
                categoryId={item.paper_category_id}
                groupId={item.paper_group_id}
                title={item.paper_group_title}
                description={item.paper_group_description}
                // coverImage={item.paper_group_image_path}
                rating={4.0}
                ratingCount="1.2k Ratings"
                benefits={["Best for people who want", "Best for people who want", "Best for people who want"]}
                originalPrice="500"
                soldCount="15k"
                isBestSeller={true}
                allData={item}
                showBuyButton={false}
                showPrice={false}
                paperType="assessment-papers"
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
