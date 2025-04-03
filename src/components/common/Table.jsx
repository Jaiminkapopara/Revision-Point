import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { flexRender } from '@tanstack/react-table'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'

const CommonTable = ({
    table, //  it is required
    tableStyle,
    tableHeadStyle,
    tableHeadRowStyle,
    tableHeadCellStyle,
    tableBodyStyle,
    tableBodyRowStyle,
    tableBodyCellStyle,
    stripedStyleTrue = false,
    tooltipPlacement = 'top',
    tableBodyClassName,
    selectRow }) => {
    return (
        <div className={tableBodyClassName}>
            <Table parentClassName={cn('h-full', tableStyle)} >
                <TableHeader className={cn("sticky z-10 top-0 select-none text-nowrap bg-muted", tableHeadStyle)}>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <TableRow key={headerGroup.id} className={cn("", tableHeadRowStyle)}>
                            {headerGroup.headers.map((header) => (
                                <TableHead
                                    key={header.id}
                                    style={{
                                        width: header.column.columnDef
                                            .enableResizing
                                            ? header.getSize()
                                            : "auto",
                                    }}
                                    className={cn(
                                        "text-left",
                                        tableHeadCellStyle,
                                        header.column.columnDef.HeaderClassName
                                    )}
                                    colSpan={header.colSpan}
                                    onClick={header.column.getToggleSortingHandler()}
                                >
                                    {header.isPlaceholder ? null : (
                                        <div
                                            {...{
                                                className: header.column.getCanSort() ? 'cursor-pointer select-none text-nowrap flex item-center gap-2 ' : '',
                                                onClick: header.column.getToggleSortingHandler(),
                                            }}
                                        >
                                            <div className=" flex items-center">{flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}</div>
                                            {header.column.getCanSort() ? (
                                                <div className="-space-y-2">
                                                    <ChevronUp
                                                        className={cn(
                                                            'size-4',
                                                            header.column.getIsSorted() === 'desc'
                                                                ? 'opacity-30'
                                                                : '',
                                                        )}
                                                        aria-hidden={true}
                                                    />
                                                    <ChevronDown
                                                        className={cn(
                                                            'size-4',
                                                            header.column.getIsSorted() === 'asc'
                                                                ? 'opacity-30'
                                                                : '',
                                                        )}
                                                        aria-hidden={true}
                                                    />
                                                </div>
                                            ) : null}

                                        </div>
                                    )}
                                </TableHead>
                            ))}
                        </TableRow>
                    ))}
                </TableHeader>
                <TableBody className={cn("", tableBodyStyle)} >
                    {table.getRowModel()?.rows?.length > 0 ? (
                        table.getRowModel().rows.map((row, index) => (
                            <TableRow
                                key={row.id}
                                className={cn(
                                    tableBodyRowStyle,
                                    selectRow && selectRow === row.original.unique_id && 'outline outline-primary bg-primary/10 hover:bg-primary/20',
                                    index % 2 === 0 ? stripedStyleTrue ?? 'bg-[#ededed]' : ''
                                )}
                            >
                                {row.getVisibleCells().map((cell) => (
                                    <TableCell
                                        key={cell.id}
                                        className={cn(
                                            "",
                                            tableBodyCellStyle,
                                            cell.column.columnDef.colClassName
                                        )}
                                    >
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell
                                colSpan={table.getAllColumns().length}
                                className="text-center py-4"
                            >
                                No Data
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    )
}

export default CommonTable
