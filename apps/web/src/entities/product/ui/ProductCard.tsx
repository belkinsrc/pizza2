import Image from "next/image";
import { ReactNode } from "react";

interface TProductCardProps {
  title: string;
  ingredients: string[];
  price: number;
  imageUrl: string;
  imageAlt?: string;
  actionSlot?: ReactNode;
}

function ProductCard({
  title,
  ingredients,
  price,
  imageUrl,
  imageAlt,
  actionSlot,
}: TProductCardProps) {
  return (
    <article className="flex w-full flex-col">
      <div className="relative flex h-[260px] w-full items-center justify-center overflow-hidden rounded-ui bg-surface-accent">
        <Image
          src={imageUrl}
          alt={imageAlt ?? title}
          width={211}
          height={212}
          className="size-[74%] object-contain mix-blend-multiply"
        />
      </div>

      <h3 className="mt-6 text-product-title font-bold text-foreground">
        {title}
      </h3>

      <p className="mt-3 line-clamp-2 text-description leading-description text-foreground-muted">
        {ingredients.join(", ")}
      </p>

      <div className="mt-4 flex items-center justify-between gap-2">
        <p className="text-price text-foreground">
          <span className="font-normal">от </span>
          <span className="font-bold">{price} ₽</span>
        </p>

        {actionSlot}
      </div>
    </article>
  );
}

export { ProductCard };
