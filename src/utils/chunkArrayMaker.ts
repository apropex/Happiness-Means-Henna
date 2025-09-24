//

const image_links = [
  "https://i.ibb.co.com/8gS8WRPX/a1.jpg",
  "https://i.ibb.co.com/jx0gTzK/a2.jpg",
  "https://i.ibb.co.com/5xXY23VW/a3.jpg",
  "https://i.ibb.co.com/xK8gRNt2/a4.jpg",
  "https://i.ibb.co.com/V0k4XJSp/a5.jpg",
  "https://i.ibb.co.com/4RNvGQFr/a6.jpg",
  "https://i.ibb.co.com/cSbGwKd6/a9.jpg",
  "https://i.ibb.co.com/Vc1SX5Qz/a10.jpg",
  "https://i.ibb.co.com/xKygz2n2/a19.jpg",
  "https://i.ibb.co.com/21GGFLDX/a17.jpg",
  "https://i.ibb.co.com/ZR02xVXZ/a11.jpg",
  "https://i.ibb.co.com/pjPMyvg4/a7.jpg",
  "https://i.ibb.co.com/RGYSgWnC/a8.jpg",
  "https://i.ibb.co.com/hxLWSDhz/a12.jpg",
  "https://i.ibb.co.com/v49S3b8K/a13.jpg",
  "https://i.ibb.co.com/m529M5bn/a14.jpg",
  "https://i.ibb.co.com/1tjsGNxB/a15.jpg",
  "https://i.ibb.co.com/Jjkxq4Cn/a16.jpg",
  "https://i.ibb.co.com/RT76X9s7/a18.jpg",
  "https://i.ibb.co.com/N2WH5Y68/a20.jpg",
];

export default function chunkArrayMaker(
  array: string[],
  chunkSize: number
): string[][] {
  const result: string[][] = [];

  for (let i = 0; i < array.length; i += chunkSize) {
    result.push(array.slice(i, i + chunkSize));
  }

  return result;
}

export const imageChunks = chunkArrayMaker(
  image_links!,
  Math.ceil(image_links!.length / 2)
);
