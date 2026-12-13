import { HomeView } from '@/components/home/home-view'
import { allLessonRefs } from '@/lib/catalog/utils'

const HomePage = () => <HomeView lessons={allLessonRefs()} locale='fr' />

export default HomePage
