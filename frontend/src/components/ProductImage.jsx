import { useState } from "react";
import ProductArt from "./ProductArt";
import "./ProductImage.css";
import {imgUrl} from "../utils/format";

export default function ProductImage({ product, index = 1 }) {
  const [state, setState] = useState("loading");
  const file = index === 1 ? product.id : `${product.id}-${index}`;

  return (
    <div className={`product-img ${state}`}>
      {state !== "error" && (
        <img
          src={imgUrl(`/images/products/${file}.jpg`)}
          alt={product.name}
          loading="lazy"
          onLoad={() => setState("loaded")}
          onError={() => setState("error")}
        />
      )}
      {state === "error" && <ProductArt product={product} />}
    </div>
  );
}
