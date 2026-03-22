"use client";

import Presentation from "@/components/Presentation";
import Slide1 from "@/slides/Slide1.mdx";
import Slide2 from "@/slides/Slide2.mdx";
import Slide3 from "@/slides/Slide3.mdx";
import Slide4 from "@/slides/Slide4.mdx";
import Slide5 from "@/slides/Slide5.mdx";
import Slide6 from "@/slides/Slide6.mdx";
import Slide7 from "@/slides/Slide7.mdx";
import Slide8 from "@/slides/Slide8.mdx";
import Slide9 from "@/slides/Slide9.mdx";
import Slide10 from "@/slides/Slide10.mdx";

export default function Home() {
  const slides = [
    <Slide1 key="1" />,
    <Slide2 key="2" />,
    <Slide3 key="3" />,
    <Slide4 key="4" />,
    <Slide5 key="5" />,
    <Slide6 key="6" />,
    <Slide7 key="7" />,
    <Slide8 key="8" />,
    <Slide9 key="9" />,
    <Slide10 key="10" />,
  ];

  return <Presentation slides={slides} />;
}
