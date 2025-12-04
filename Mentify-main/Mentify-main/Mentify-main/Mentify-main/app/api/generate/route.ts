// import { NextResponse, NextRequest } from 'next/server';
// import Replicate from 'replicate';

// const replicate = new Replicate({
//     auth: process.env.REPLICATE_API_TOKEN,
// });

// export const GET = async () => {
//     return NextResponse.json({ message: 'Hello, Next.js Version 13!' }, { status: 200 });
// };

// export const POST = async (request: NextRequest) => {

//     // @ts-ignore
//     const body = await request.json();

//     const { gender, userPrompt, selectedFile } = body;

//     const prompt = userPrompt ? userPrompt : `Generate a image of a ${gender}`;

//     const imageGeneration = await replicate.run(
//         "stability-ai/stable-diffusion:ac732df83cea7fff18b8472768c88ad041fa750ff7682a21affe81863cbe77e4",
//         {
//             input: {
//                 prompt: prompt,
//             }
//         }
//     );

//     if (!imageGeneration) {
//         return NextResponse.json({ message: 'Error generating image' }, { status: 500 })
//     }

//     // @ts-ignore
//     const image = imageGeneration[0];

//     const SwapImage = await replicate.run(
//         "yan-ops/face_swap:d5900f9ebed33e7ae08a07f17e0d98b4ebc68ab9528a70462afc3899cfe23bab",
//         {
//             input: {
//                 weight: 0.5,
//                 cache_days: 10,
//                 det_thresh: 0.1,
//                 request_id: "aa6a2aad-90ec-4c00-b90b-89f4d62e6b84",
//                 source_image: selectedFile,
//                 target_image: image,
//             }
//         }
//     );

//     if (!SwapImage) {
//         return NextResponse.json({ message: 'Error generating image' }, { status: 500 })
//     }

//     // @ts-ignore
//     const swapppedImage = SwapImage.image as string;

//     return NextResponse.json({ imageURl: swapppedImage }, { status: 200 })
// };




import { NextResponse, NextRequest } from 'next/server';
import Replicate from 'replicate';

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

export const GET = async () => {
  return NextResponse.json({ message: 'Hello, Next.js Version 13!' }, { status: 200 });
};

export const POST = async (request: NextRequest) => {
  try {
    if (!process.env.REPLICATE_API_TOKEN) {
      return NextResponse.json({ error: "Missing Replicate API token" }, { status: 500 });
    }

    // @ts-ignore
    const body = await request.json();
    const { gender, userPrompt, selectedFile } = body;

    const prompt = userPrompt ? userPrompt : `Generate an image of a ${gender}`;

    // 1️⃣ Generate base image with Stable Diffusion
    const imageGeneration = await replicate.run(
      "stability-ai/stable-diffusion:ac732df83cea7fff18b8472768c88ad041fa750ff7682a21affe81863cbe77e4",
      {
        input: {
          prompt: prompt,
        },
      }
    );

    if (!imageGeneration || !Array.isArray(imageGeneration)) {
      return NextResponse.json({ error: "Error generating base image" }, { status: 500 });
    }

    const image = imageGeneration[0]; // URL of generated image

    // 2️⃣ Run Face Swap
    const swapImage = await replicate.run(
      "yan-ops/face_swap:d5900f9ebed33e7ae08a07f17e0d98b4ebc68ab9528a70462afc3899cfe23bab",
      {
        input: {
          weight: 0.5,
          cache_days: 10,
          det_thresh: 0.1,
          request_id: crypto.randomUUID(),

          source_image: selectedFile, // uploaded user image
          target_image: image,        // generated AI image
        },
      }
    );

    if (!swapImage) {
      return NextResponse.json({ error: "Error generating swapped image" }, { status: 500 });
    }

    const swappedImage = Array.isArray(swapImage) ? swapImage[0] : swapImage;

    return NextResponse.json({ imageURl: swappedImage }, { status: 200 });
  } catch (err: any) {
    console.error("Error in /api/generate:", err);
    return NextResponse.json({ error: "Something went wrong", details: err.message }, { status: 500 });
  }
};
