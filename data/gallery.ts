export interface GalleryItem {
  id: string;
  image: string;
  username: string;
  alt: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'print-01',
    image: '/assets/print_farm_1.jpg',
    username: '@user_print_01',
    alt: '3D printed part from community member'
  },
  {
    id: 'print-02',
    image: '/assets/print_farm_2.jpg',
    username: '@industrial_lab',
    alt: 'Industrial 3D printed component'
  },
  {
    id: 'print-03',
    image: '/assets/print_farm_3.jpg',
    username: '@carbon_master',
    alt: 'Carbon fiber 3D print'
  },
  {
    id: 'print-04',
    image: '/assets/print_farm_4.jpg',
    username: '@additive_factory',
    alt: 'Additive manufacturing print'
  },
  {
    id: 'print-05',
    image: '/assets/print_farm_5.jpg',
    username: '@proto_labs',
    alt: 'Prototype 3D print'
  },
  {
    id: 'print-06',
    image: '/assets/print_farm_6.jpg',
    username: '@engineering_hub',
    alt: 'Engineering 3D print'
  }
];
