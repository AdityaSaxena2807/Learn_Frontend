import { useRef } from "react";
import { Button, Image } from "antd";

function ImageScroll() {
  const listRef = useRef(null);
  const imagesUrl = Array.from(
    { length: 30 },
    (_, i) => `https://picsum.photos/400/550?random=${i + 1}`,
  );

  function scrollToImage(index) {
    const listNode = listRef.current;
    if (!listNode) return;

    const imgNode = listNode.querySelectorAll("li")[index];
    if (!imgNode) return;

    imgNode.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }

  return (
    <div className="h-screen p-6">
      <div className="flex justify-center gap-5 my-10">
        <Button onClick={() => scrollToImage(0)}>1</Button> 
        <Button onClick={() => scrollToImage(1)}>2</Button>
        <Button onClick={() => scrollToImage(2)}>3</Button>
      </div>

      <div className="overflow-x-auto">
        <ul
          ref={listRef}
          className="flex gap-6 w-full list-none p-0 m-0 scroll-smooth"
        >
          {imagesUrl.map((url, index) => (
            <li key={index} className="min-w-fit flex-shrink: 0">
              <Image
                src={url}
                alt={`cat-${index + 1}`}
                width={400}
                height={550}
                className="object-cover rounded-lg"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ImageScroll;
