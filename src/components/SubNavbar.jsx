"use client"

import { getActivePaperCategories, getPaperCategoryByPaperType } from '@/services/paperCategories.services'
import Link from 'next/link'
import React, { useEffect, useMemo } from 'react'
import { QUERY_KEYS as PAPER_CATEGORIES_QUERY_KEYS } from '@/app/admin/paper-categories/utils/constants'
import { QUERY_KEYS as PAPER_GROUPS_QUERY_KEYS } from '@/app/admin/paper-groups/utils/constants'
import { toastError } from '@/utils/toast.utils'
import { useQuery } from '@tanstack/react-query'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { getActivePaperGroups } from '@/services/paperGroups.services'
import { cn } from '@/lib/utils'
import { useRouter } from 'next/navigation'
import { Loader } from "lucide-react";
import { PAPEER_TYPES_OBJECT } from '@/utils/constants/common-constants'

const ListItem = React.forwardRef(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <div
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground capitalize",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </div>
      </NavigationMenuLink>
    </li>
  )
})

const SubNavbar = () => {

  const router = useRouter()

  const { data: activePaperCategories, isLoading: activePaperCategoriesLoading, error: activePaperCategoriesError } = useQuery({
    queryKey: PAPER_CATEGORIES_QUERY_KEYS.PAPER_CATEGORY_BY_PAPER_TYPE(PAPEER_TYPES_OBJECT.past_paper),
    queryFn: () => getPaperCategoryByPaperType({ paperType: PAPEER_TYPES_OBJECT.past_paper }),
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

  const paperCategoriesOptions = useMemo(() => {
    if (!activePaperCategories) return []
    return activePaperCategories?.map((category) => ({
      label: category.paper_category_title,
      value: category.paper_category_id
    }))
  }, [activePaperCategories])

  return (
    <div className="justify-between items-center p-4 py-2 w-full bg-blue-primary text-white xl:flex hidden">
      <div className="flex items-center justify-center gap-4 w-full max-w-8xl mx-auto">
        <div className="flex items-center justify-center gap-4 px-8 w-full text-md">
          {(activePaperCategoriesLoading || paperGroupLoading) && <Loader className="size-4 shrink-0 animate-spin" aria-hidden="true" />}
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link href="/papers" legacyBehavior passHref>
                  <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "bg-transparent uppercase font-semibold")}>
                    All Papers
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              {paperCategoriesOptions?.map((category) => (<NavigationMenuItem key={category.value}>
                <NavigationMenuTrigger className="bg-transparent uppercase">{category.label}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                    {paperGroups?.filter(paperGroup => paperGroup.paper_category_id === category.value)?.map((item) => (
                      <ListItem
                        key={item.paper_group_id}
                        title={item.paper_group_title}
                        onClick={() => router.push(`/papers/${category.value}/${item.paper_group_id}`)}
                      >
                        {item.paper_group_description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>))}
              <NavigationMenuItem>
                <Link href="/" legacyBehavior passHref>
                  <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "bg-transparent uppercase font-semibold")}>
                    Pricing
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </div>
  )
}

export default SubNavbar
