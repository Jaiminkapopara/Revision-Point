import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
  } from "lucide-react";
  import { cn } from "@/lib/utils";
  import { Button } from "./button";
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "./select";
  
  const pageOptions = [10, 25, 50, 100];
  
  function Pagination({ page, setPage, pageCount, maxPageNumbers = 5 }) {
    if (!pageCount) return null;
  
    const currentPageIndex = page - 1;
  
    let startPage = Math.max(0, currentPageIndex - Math.floor(maxPageNumbers / 2));
    let endPage = Math.min(pageCount - 1, startPage + maxPageNumbers - 1);
  
    if (currentPageIndex < Math.floor(maxPageNumbers / 2)) {
      endPage = Math.min(maxPageNumbers - 1, pageCount - 1);
    }
    if (currentPageIndex >= pageCount - Math.floor(maxPageNumbers / 2)) {
      startPage = Math.max(0, pageCount - maxPageNumbers);
    }
  
    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
  
    return (
      <div className="flex justify-center space-x-1 sm:space-x-2 px-1 sm:px-2">
        {startPage > 0 && (
          <>
            <Button variant="outline" className='px-1 sm:px-2 py-1 text-xs sm:text-sm' onClick={() => setPage(1)}>1</Button>
            {startPage > 1 && <span className="text-xs sm:text-sm">...</span>}
          </>
        )}
        {pages.map(pageNumber => (
          <Button
            key={pageNumber}
            variant="outline"
            onClick={() => setPage(pageNumber + 1)}
            className={cn('px-1 sm:px-2 py-1 transition-none text-xs sm:text-sm', {
              'font-bold bg-blue-primary text-white border-blue-primary hover:text-white hover:bg-blue-primary/60 hover:border-blue-primary/60': currentPageIndex === pageNumber
            })}
          >
            {pageNumber + 1}
          </Button>
        ))}
        {endPage < pageCount - 1 && (
          <>
            {endPage < pageCount - 2 && <span className="text-xs sm:text-sm">...</span>}
            <Button variant="outline" className='px-1 sm:px-2 py-1 text-xs sm:text-sm' onClick={() => setPage(pageCount)}>{pageCount}</Button>
          </>
        )}
      </div>
    );
  }
  
  export function DataTablePagination({ page, setPage, limit, setLimit, rowCount, customPerPageOptions }) {
    const perPageOptions = customPerPageOptions || pageOptions;
    const pageCount = Math.ceil(rowCount / limit);
  
    return (
      <div className="flex flex-col sm:flex-row items-center justify-between px-2 pb-4 space-y-2 sm:space-y-0">
        <div className="text-xs sm:text-sm text-muted-foreground order-2 sm:order-1">
          showing {(page - 1) * limit + 1} to {Math.min(page * limit, rowCount)} of {rowCount} rows
        </div>
        <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 lg:space-x-8 order-1 sm:order-2">
          <div className="flex items-center gap-x-2">
            <p className="text-xs sm:text-sm font-medium m-0">Rows per page</p>
            <Select
              value={`${limit}`}
              onValueChange={(value) => setLimit(Number(value))}
            >
              <SelectTrigger className="h-8 !w-[60px] sm:!w-[70px]">
                <SelectValue placeholder={limit} />
              </SelectTrigger>
              <SelectContent side="top">
                {perPageOptions.map((pageSize) => (
                  <SelectItem key={pageSize} value={`${pageSize}`}>
                    {pageSize}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center space-x-1 sm:space-x-2">
            <div className="hidden sm:flex w-[100px] items-center justify-center text-sm font-medium">
              Page {page} of {pageCount}
            </div>
            <Button variant="outline" className='p-1' onClick={() => setPage(1)} disabled={page === 1}>
              <span className="sr-only">Go to first page</span>
              <ChevronsLeft size={16} />
            </Button>
            <Button variant="outline" className='p-1' onClick={() => setPage(page - 1)} disabled={page === 1}>
              <span className="sr-only">Go to previous page</span>
              <ChevronLeft size={16} />
            </Button>
            <Pagination page={page} setPage={setPage} pageCount={pageCount} maxPageNumbers={3} />
            <Button variant="outline" className='p-1' onClick={() => setPage(page + 1)} disabled={page === pageCount}>
              <span className="sr-only">Go to next page</span>
              <ChevronRight size={16} />
            </Button>
            <Button variant="outline" className='p-1' onClick={() => setPage(pageCount)} disabled={page === pageCount}>
              <span className="sr-only">Go to last page</span>
              <ChevronsRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    );
  }
  