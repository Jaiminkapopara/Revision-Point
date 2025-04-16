import { Card, CardContent } from '@/components/ui/card'
import { CATEGORIES } from '@/lib/mathQustions'
import React from 'react'

const CategorySelector = ({ onSelectCategory }) => {
  return (
    <Card className="backdrop-blur-sm rounded-xl p-6 md:p-8 w-full bg-muted/20">
      <CardContent className="p-0">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-muted-foreground mb-4">Choose a Category</h2>
          <p className="text-muted-foreground/50 mb-8">Pick a math category to sprint through!</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATEGORIES.map((category) => (
              <div 
                key={category.id}
                className={`category-card ${category.bgColor} border-2 ${category.borderColor} rounded-xl p-5 cursor-pointer glow-effect transition-all shadow-sm hover:shadow-md`}
                onClick={() => onSelectCategory(category.id)}
              >
                <div className="flex flex-col items-center">
                  <div className={`w-16 h-16 rounded-full ${category.bgColor.replace('50', '100')} flex items-center justify-center mb-3 shadow-inner`}>
                    <span className={`text-2xl font-bold ${category.textColor}`}>{category.symbol}</span>
                  </div>
                  <h3 className={`text-lg font-bold ${category.textColor}`}>{category.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default CategorySelector
