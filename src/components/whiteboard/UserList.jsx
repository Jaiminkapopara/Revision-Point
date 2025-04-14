import React from 'react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip'
import { Avatar, AvatarFallback } from '../ui/avatar'

const UserList = () => {
  return (
    <TooltipProvider>
      <div className="flex -space-x-2">
        {users.map((user) => (
          <Tooltip key={user.id}>
            <TooltipTrigger asChild>
              <Avatar
                className={`h-8 w-8 border-2 border-white dark:border-gray-800 ${user.isActive ? "" : "opacity-60"}`}
              >
                <AvatarFallback style={{ backgroundColor: user.color }}>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              {user.name} {user.isActive ? "(Active)" : "(Inactive)"}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}

export default UserList
