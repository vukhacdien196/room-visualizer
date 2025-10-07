export const BannerService = {
  getData() {
    return [
      {
        itemImageSrc: "/landing/banners/2.jpg",
        thumbnailImageSrc: "/landing/banners/2.jpg",
        alt: "Description for Image 1",
        title: "Title 1",
      },
      {
        itemImageSrc: "/landing/banners/1.png",
        thumbnailImageSrc: "/landing/banners/1.png",
        alt: "Description for Image 2",
        title: "Title 2",
      },
      {
        itemImageSrc: "/landing/banners/3.jpg",
        thumbnailImageSrc: "/landing/banners/3.jpg",
        alt: "Description for Image 3",
        title: "Title 3",
      },
      {
        itemImageSrc: "/landing/banners/4.jpg",
        thumbnailImageSrc: "/landing/banners/4.jpg",
        alt: "Description for Image 4",
        title: "Title 4",
      },
    ];
  },

  getImages() {
    return Promise.resolve(this.getData());
  },
};
