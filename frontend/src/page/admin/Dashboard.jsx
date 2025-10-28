import CardPage from '@/components/admin/CardPage'
import LineChart from '@/components/admin/LineChart'
const Dashboard = () => {
  return (
    <div className='p-3 flex flex-col gap-3'>
      <CardPage />
      <LineChart />
    </div>
  )
}

export default Dashboard
