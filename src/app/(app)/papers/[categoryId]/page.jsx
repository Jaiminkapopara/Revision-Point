"use client"

import { getActivePaperCategories } from "@/services/paperCategories.services"
import { getActivePaperGroups, purchasePaperGroupByCoin } from "@/services/paperGroups.services"
import { toastError, toastSuccess } from "@/utils/toast.utils"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { use, useEffect, useMemo, useState } from "react"
import { QUERY_KEYS as PAPER_CATEGORIES_QUERY_KEYS } from '@/app/admin/paper-categories/utils/constants'
import { QUERY_KEYS as PAPER_GROUPS_QUERY_KEYS } from '@/app/admin/paper-groups/utils/constants'
import PaperCard from "@/components/PaperCard"
import Link from "next/link"
import { ChevronsRight } from "lucide-react"
import { useParams } from "next/navigation"
import { PurchaseModal } from "@/components/PurchaseModal"
import { convertPriceToCoins } from "@/utils/price-to-coin-converter"
import { useUser } from "@/contexts/UserProvider"
import { QUERY_KEYS } from "@/utils/constants/query-keys"
import ShareButton from "@/components/share/ShareButton"
import { SHARE_RESOURCE_TYPES } from "@/utils/constants/share-constants"

export default function Page() {

  const { user } = useUser()
  const { categoryId } = useParams()
  const queryClient = useQueryClient()

  const [currentCategory, setCurrentCategory] = useState(null)
  const [purchaseModalOpen, setPurchaseModalOpen] = useState(false)
  const [selectedPaperGroup, setSelectedPaperGroup] = useState(null)

  const { data: activePaperCategories, isLoading: activePaperCategoriesLoading, error: activePaperCategoriesError } = useQuery({
    queryKey: PAPER_CATEGORIES_QUERY_KEYS.ACTIVE_PAPER_CATEGORIES,
    queryFn: getActivePaperCategories,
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

  const purchasePaperGroupByCoinMutation = useMutation({
    mutationFn: purchasePaperGroupByCoin,
    onSuccess: () => {
      toastSuccess("paper group purchased successfully")
      setPurchaseModalOpen(false)
      queryClient.invalidateQueries({ queryKey: PAPER_GROUPS_QUERY_KEYS.ACTIVE_PAPER_GROUPS })
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.COIN_DETAILS })
    },
    onError: (error) => {
      toastError(`Error while purchasing paper group by coins`, error)
    }
  })

  const handleBuyClick = (data) => {
    setSelectedPaperGroup({ ...data, coin_cost: data.price ? convertPriceToCoins(data.price) : 0 })
    setPurchaseModalOpen(true)
  }

  const handleBuyWithCoins = (data) => {
    purchasePaperGroupByCoinMutation.mutate({ body: { paper_group_id: data.paper_group_id } })
  }

  const handleBuyWithPayment = () => {
  }

  if (!currentCategory) return <div className="flex items-center justify-center">
    <h1 className="text-2xl font-semibold">
      Papers Not Found
    </h1>
  </div>

  return (
    <main className="">
      <PurchaseModal
        isOpen={purchaseModalOpen}
        onClose={() => setPurchaseModalOpen(false)}
        paperGroup={selectedPaperGroup}
        isLoading={purchasePaperGroupByCoinMutation.isPending}
        userCoins={user?.coins}
        onBuyWithCoins={handleBuyWithCoins}
        onBuyWithPayment={handleBuyWithPayment}
      />
      <div className="flex flex-col items-center justify-center w-full max-w-7xl mx-auto md:p-10 p-5">
        <div className="flex flex-col justify-center gap-4 w-full">
          <div className="flex items-center justify-between gap-4 w-full">
            <div className="bg-uppercase text-2xl font-semibold">{currentCategory.paper_category_title}</div>
            <div className="flex items-center gap-3">
              <ShareButton
                display="button"
                size="sm"
                resourceType={SHARE_RESOURCE_TYPES.PAPER_CATEGORY}
                resourceId={currentCategory.paper_category_id}
                title={currentCategory.paper_category_title}
                subtitle={currentCategory.paper_category_description}
                label="Share"
              />
              <Link href={`/papers/${currentCategory.paper_category_id}`} className="text-blue-primary flex items-center gap-2">View All <ChevronsRight size={20} /></Link>
            </div>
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
                currentPrice={item.price}
                soldCount="15k"
                isBestSeller={true}
                allData={item}
                onBuyClick={handleBuyClick}
                isPurchased={item?.is_purchased}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
