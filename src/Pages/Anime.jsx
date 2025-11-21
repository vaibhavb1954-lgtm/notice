import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Anime() {
  let [anime, setAnime] = useState([]);
  useEffect(() => {
    fetch("https://api.jikan.moe/v4/anime").then((response) => {
      return response.json();
    }).then((data) => {
      console.log(data);

      setAnime(data["data"].slice(0, 8))
    })
  }, [])
  return (
    <>
      <div className="page-content">
        {/* Anime Listing Area Start */}
        <section className="trending p-40">
          <div className="container-fluid">
            <div className="row">
              <div className="col-xxl-3">
                <div className="row">

                  <div className="col-xxl-12 col-xl-8">
                    <div className="top-anime mb-12">
                      <h2 className="h-30 bold color-white mb-12">Top Rated Anime</h2>
                      <p className="sec sm mb-24">
                        Based on your filter
                      </p>
                      <div className="row">
                        <div className="col-xxl-12 col-md-6">
                          <a href="movie-detail.html" className="anime-card mb-12">
                            <img src="assets/media/anime-card/img-27.png" alt />
                            <div className="text-block">
                              <div className="sm-title">
                                <h6 className="color-white">The Daily Life of the Immortal King</h6>
                                <p className="color-medium-gray sm sec">Season 3</p>
                              </div>
                              <ul className="tag unstyled">
                                <li>Action</li>
                                <li>2021</li>
                                <li>EP-24</li>
                                <li className="icon"><i className="fas fa-star" /></li>
                                <li>8.5</li>
                              </ul>
                            </div>
                          </a>
                        </div>
                        <div className="col-xxl-12 col-md-6">
                          <a href="movie-detail.html" className="anime-card mb-12">
                            <img src="assets/media/anime-card/img-28.png" alt />
                            <div className="text-block">
                              <div className="sm-title">
                                <h6 className="color-white">The Daily Life of the Immortal King</h6>
                                <p className="color-medium-gray sm sec">Season 3</p>
                              </div>
                              <ul className="tag unstyled">
                                <li>Action</li>
                                <li>2021</li>
                                <li>EP-24</li>
                                <li className="icon"><i className="fas fa-star" /></li>
                                <li>8.5</li>
                              </ul>
                            </div>
                          </a>
                        </div>
                        <div className="col-xxl-12 col-md-6">
                          <a href="movie-detail.html" className="anime-card mb-12">
                            <img src="assets/media/anime-card/img-27.png" alt />
                            <div className="text-block">
                              <div className="sm-title">
                                <h6 className="color-white">The Daily Life of the Immortal King</h6>
                                <p className="color-medium-gray sm sec">Season 3</p>
                              </div>
                              <ul className="tag unstyled">
                                <li>Action</li>
                                <li>2021</li>
                                <li>EP-24</li>
                                <li className="icon"><i className="fas fa-star" /></li>
                                <li>8.5</li>
                              </ul>
                            </div>
                          </a>
                        </div>
                        <div className="col-xxl-12 col-md-6">
                          <a href="movie-detail.html" className="anime-card mb-12">
                            <img src="assets/media/anime-card/img-29.png" alt />
                            <div className="text-block">
                              <div className="sm-title">
                                <h6 className="color-white">The Daily Life of the Immortal King</h6>
                                <p className="color-medium-gray sm sec">Season 3</p>
                              </div>
                              <ul className="tag unstyled">
                                <li>Action</li>
                                <li>2021</li>
                                <li>EP-24</li>
                                <li className="icon"><i className="fas fa-star" /></li>
                                <li>8.5</li>
                              </ul>
                            </div>
                          </a>
                        </div>
                        <div className="col-xxl-12 col-md-6">
                          <a href="movie-detail.html" className="anime-card mb-12">
                            <img src="assets/media/anime-card/img-30.png" alt />
                            <div className="text-block">
                              <div className="sm-title">
                                <h6 className="color-white">The Daily Life of the Immortal King</h6>
                                <p className="color-medium-gray sm sec">Season 3</p>
                              </div>
                              <ul className="tag unstyled">
                                <li>Action</li>
                                <li>2021</li>
                                <li>EP-24</li>
                                <li className="icon"><i className="fas fa-star" /></li>
                                <li>8.5</li>
                              </ul>
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xxl-9">
                <p className="sm-title mb-40">154 items</p>
                <div className="row">
                  {anime.map((value, index) => {
                    return (
                      <>
                        <div className="col-md-4 col-sm-6 mb-40">
                          <div className="card st-2 m-0">
                            <div className="img-block mb-20">
                              <img src={value.images.webp.image_url} alt />
                              <a href="movie-detail.html" className="cus-btn light">
                                Stream Now
                                <i className="far fa-play" />
                              </a>
                            </div>
                            <div className="content">
                              <h4 className="h-24 color-white bold">{value.title_english}</h4>
                              <ul className="tag unstyled">
                                <li>{value["genres"][0]["name"]}</li>
                                <li>{value.duration}</li>
                                <li>{value.score}</li>
                                <li className="icon"><i className="fas fa-star" /></li>
                                <li>{value.rating}</li>
                              </ul>
                            </div>
                          </div>
                        </div>

                      </>
                    )
                  })}

                </div>
                <ul className="pagination unstyled">
                  <li><a href="#"><i className="fas fa-chevron-left" /></a></li>
                  <li><a href="#" className="active">1</a></li>
                  <li><a href="#">2</a></li>
                  <li><a href="#">3</a></li>
                  <li><a href="#">4</a></li>
                  <li><a href="#">5</a></li>
                  <li><a href="#">6</a></li>
                  <li><a href="#"><i className="fas fa-chevron-right" /></a></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        {/* Anime Listing Area end */}
      </div>
      {/* Main Content End */}

    </>
  )
}

export default Anime