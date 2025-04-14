/* eslint-disable react/prop-types */
import { useState } from "react";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Button } from "./button";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuCheckboxItem
} from "./dropdown-menu";
import { GripVertical, Settings2 } from "lucide-react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";

function SortableItem({ id, column, headers }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="flex items-center group  select-none"
        >
            <DropdownMenuCheckboxItem
                className="capitalize w-full"
                checked={column.getIsVisible()}
                onCheckedChange={(value) => column.toggleVisibility(!!value)}
                onSelect={(e) => e.preventDefault()}
            >
                {headers ? headers[column.id] : column.id}
            </DropdownMenuCheckboxItem>
            <div
                {...attributes}
                {...listeners}
                className="p-1 rounded-sm cursor-grab opacity-50 group-hover:opacity-100 hover:bg-gray-100 active:cursor-grabbing"
            >
                <GripVertical className="h-4 w-4" />
            </div>
        </div>
    );
}

export function DataTableViewOptions({ table, headers }) {
    const [columnsOrder, setColumnsOrder] = useState(
        table.getAllColumns().map((column) => column.id)
    );

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5 // Minimum distance for drag activation
            }
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates
        })
    );

    const handleDragEnd = ({ active, over }) => {
        if (active.id !== over?.id) {
            const oldIndex = columnsOrder.indexOf(active.id);
            const newIndex = columnsOrder.indexOf(over.id);
            const newOrder = arrayMove(columnsOrder, oldIndex, newIndex);

            setColumnsOrder(newOrder);
            table.setColumnOrder(newOrder);
        }
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    className="ml-auto p-2 gap-2"
                >
                    <Settings2 className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                className="w-56 max-h-96 overflow-y-auto shadow-lg"
            >
                <DropdownMenuLabel className="text-sm font-medium">
                    Display properties
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    modifiers={[restrictToVerticalAxis]}
                    onDragEnd={handleDragEnd}
                >
                    <SortableContext
                        items={columnsOrder}
                        strategy={verticalListSortingStrategy}
                    >
                        <div className="py-1">
                            {columnsOrder.map((columnId) => {
                                const column = table
                                    .getAllColumns()
                                    .find((col) => col.id === columnId);

                                return column?.getCanHide() ? (
                                    <SortableItem
                                        key={columnId}
                                        id={columnId}
                                        column={column}
                                        headers={headers}
                                    />
                                ) : null;
                            })}
                        </div>
                    </SortableContext>
                </DndContext>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}