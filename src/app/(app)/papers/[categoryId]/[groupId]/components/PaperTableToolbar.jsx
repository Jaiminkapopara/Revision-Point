import { Button } from '@/components/ui/button';
import { DataTableFacetedFilter } from '@/components/ui/data-table-faceted-filter';
import { DataTableViewOptions } from '@/components/ui/data-table-view-options';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { PLAN_OPTIONS } from '@/utils/constants/common-constants';
import { PlusCircle, X } from 'lucide-react';
import React, { useMemo } from 'react'

const PaperTableToolbar = ({ table, columnsMapping, originalData, schoolOptions }) => {

    const isFiltered = table.getState().columnFilters.length > 0;

    const paperYearOptions = useMemo(() => {
        if (!originalData) return [];
        const uniqueValues = [...new Set(originalData.map((row) => row.paper_year))];
        return uniqueValues.map((value) => ({
            label: value,
            value: value,
        }));
    }, [originalData]);

    const difficultyLevelOptions = useMemo(() => {
        if (!originalData) return [];
        const uniqueValues = [...new Set(originalData.map((row) => row.difficulty_level))];
        return uniqueValues.map((value) => ({
            label: value,
            value: value,
        }));
    }, [originalData]);

    const durationOptions = useMemo(() => {
        if (!originalData) return [];
        const uniqueValues = [...new Set(originalData.map((row) => row.duration))];
        return uniqueValues.map((value) => ({
            label: value + " Minutes",
            value: value,
        }));
    }, [originalData]);

    const marksOptions = useMemo(() => {
        if (!originalData) return [];
        const uniqueValues = [...new Set(originalData.map((row) => row.total_marks))];
        return uniqueValues.map((value) => ({
            label: value + " Marks",
            value: value,
        }));
    }, [originalData]);

    return (
        <div className="flex items-center justify-between gap-2">
            <div className="flex flex-1 items-center space-x-2">
                <Input
                    placeholder="Filter Paper by Title..."
                    value={table.getColumn("paper_title")?.getFilterValue() ?? ""}
                    onChange={(event) =>
                        table.getColumn("paper_title")?.setFilterValue(event.target.value)
                    }
                    className="h-8 w-[150px] lg:w-[250px]"
                />
                {table.getColumn("school_id") && (
                    <DataTableFacetedFilter
                        column={table.getColumn("school_id")}
                        title="School"
                        options={schoolOptions}
                    />
                )}
                {table.getColumn("paper_year") && (
                    <DataTableFacetedFilter
                        column={table.getColumn("paper_year")}
                        title="Year"
                        options={paperYearOptions}
                    />
                )}
                {table.getColumn("difficulty_level") && (
                    <DataTableFacetedFilter
                        column={table.getColumn("difficulty_level")}
                        title="Difficulty Level"
                        options={difficultyLevelOptions}
                    />
                )}
                {table.getColumn("duration") && (
                    <DataTableFacetedFilter
                        column={table.getColumn("duration")}
                        title="Duration"
                        options={durationOptions}
                    />
                )}
                {table.getColumn("total_marks") && (
                    <DataTableFacetedFilter
                        column={table.getColumn("total_marks")}
                        title="Difficulty Level"
                        options={marksOptions}
                    />
                )}
                {table.getColumn("is_premium") && (
                    <DataTableFacetedFilter
                        column={table.getColumn("is_premium")}
                        title="Plan"
                        options={PLAN_OPTIONS}
                    />
                )}

                {isFiltered && (
                    <Button
                        variant="ghost"
                        onClick={() => {
                            table.resetColumnFilters();
                            setMonthFilter();
                        }}
                        className="text-red-500 h-8 px-1 lg:px-2 hover:bg-red-100 hover:text-red-700"
                    >
                        Reset
                        <X className="ml-2 h-4 w-4" />
                    </Button>
                )}
            </div>
            <DataTableViewOptions table={table} headers={columnsMapping} />
        </div>
    )
}

export default PaperTableToolbar
