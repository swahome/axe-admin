import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { type RecentSale } from '../data/dashboard-presets'

type RecentSalesProps = {
  sales: RecentSale[]
}

export function RecentSales({ sales }: RecentSalesProps) {
  return (
    <div className='space-y-8'>
      {sales.map((sale, index) => (
        <div key={sale.email} className='flex items-center gap-4'>
          <Avatar
            className={index === 1 ? 'flex h-9 w-9 items-center justify-center space-y-0 border' : 'h-9 w-9'}
          >
            <AvatarImage src={sale.avatarSrc} alt={sale.name} />
            <AvatarFallback>{sale.initials}</AvatarFallback>
          </Avatar>
          <div className='flex flex-1 flex-wrap items-center justify-between'>
            <div className='space-y-1'>
              <p className='text-sm leading-none font-medium'>{sale.name}</p>
              <p className='text-sm text-muted-foreground'>{sale.email}</p>
            </div>
            <div className='font-medium'>{sale.amount}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
