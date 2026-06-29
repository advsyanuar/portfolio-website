import Carousel from './Carousel'

const PhotoCarousel = () => {
  return (
    <div style={{  position: 'relative' }}>
      <Carousel
        baseWidth={200}
        autoplay={false}
        autoplayDelay={3000}
        pauseOnHover={false}
        loop={false}
        round={false}
      />
    </div>
  )
}

export default PhotoCarousel
