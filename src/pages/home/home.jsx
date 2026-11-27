import HomeCollection from "./homeCollection"
import HomeGallery from "./homeGallery"
import HomeIntro from "./homeIntro"
import HomeNews from "./homeNews"
import HomeTopSlider from "./homeTopSlider"
import Statistics from "./statistiks"

const Home = () => {
  return (
    <>
      <HomeTopSlider/>
      <HomeIntro />
      <Statistics />
      <HomeCollection />
      <HomeGallery />
      <HomeNews />
    </>
  )
}

export default Home