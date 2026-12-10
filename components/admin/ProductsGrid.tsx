"use client";
import { useProducts } from "@/hooks/useProducts";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Trash2, ShoppingBag } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import EditProductPopUp from "./EditProductPopUp";
import { Switch } from "@/components/ui/switch";
import { motion, AnimatePresence } from "framer-motion";

const ProductsGrid = () => {
  const { products, deleteProduct } = useProducts();

  return (
    <>
      {products?.length === 0 && (
        <div className="ticket mx-auto max-w-xl p-12 text-center">
          <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-[4px] border border-line bg-paper">
            <ShoppingBag className="h-7 w-7 text-ink-400" strokeWidth={1.5} />
          </div>
          <h2 className="font-display text-xl font-bold tracking-tight text-ink-900">
            قائمة المنتجات فارغة
          </h2>
          <p className="mx-auto mt-2 max-w-xs text-sm text-ink-500">
            لم تقم بإضافة أي منتجات بعد. اضغط على زر &quot;إضافة منتج جديد&quot;
            للبدء.
          </p>
        </div>
      )}
      <motion.div
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <AnimatePresence>
          {products?.map((product: any, idx: number) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ delay: idx * 0.04, duration: 0.25 }}
              layout
            >
              <ProductCard product={product} onDelete={deleteProduct} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
};

const ProductCard = ({
  product,
  onDelete,
}: {
  product: any;
  onDelete: any;
}) => {
  const { updateProduct } = useProducts();

  const toggleStock = (checked: boolean) => {
    const formData = new FormData();
    formData.append("inStock", String(checked));
    updateProduct({ id: product._id, data: formData });
  };

  return (
    <Card
      className={`ticket ticket-hover h-full gap-0 overflow-hidden py-0 ${
        !product.inStock ? "opacity-75" : ""
      }`}
    >
      <div className="relative h-52 w-full overflow-hidden border-b border-line bg-paper-deep">
        <Image
          src={product.images?.[0] || product.image || ""}
          alt={product.name}
          fill
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
        />
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-surface/70">
            <span className="stamp rotate-[-6deg] border-2 border-brand-700 bg-surface px-4 py-1.5 text-brand-700">
              غير متوفر
            </span>
          </div>
        )}
        {product.images?.length > 1 && (
          <div className="num absolute bottom-3 right-3 rounded-[3px] border border-line bg-surface/95 px-2 py-1 text-[11px] font-bold text-ink-600">
            {product.images.length} صور
          </div>
        )}
        <div className="num absolute left-3 top-3 rounded-[3px] border border-line bg-surface px-3 py-1.5 text-sm font-bold text-ink-900 shadow-ticket">
          {product.price}{" "}
          <span className="text-[10px] font-semibold text-ink-400">
            ج.م / {product.unit}
          </span>
        </div>
      </div>
      <CardHeader className="flex flex-row items-center justify-between px-5 pb-2 pt-4">
        <CardTitle className="line-clamp-1 font-display text-lg font-bold text-ink-900">
          {product.name}
        </CardTitle>
        <Switch
          className="flex-row-reverse data-[state=checked]:bg-brand-700"
          checked={product.inStock}
          onCheckedChange={toggleStock}
        />
      </CardHeader>
      <CardContent className="flex-1 px-5 pb-4">
        <p className="text-sm text-ink-500">
          {product.inStock ? "المنتج متاح للطلب" : "المنتج غير متاح حالياً"}
        </p>
      </CardContent>
      <CardFooter className="mt-auto flex justify-between border-t border-line bg-paper/60 p-3">
        <EditProductPopUp product={product} />

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="rounded-[3px] px-3 font-semibold text-ink-400 transition-colors hover:bg-brand-50 hover:text-brand-700"
            >
              <Trash2 className="ml-1.5 h-4 w-4" /> حذف
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent
            className="rounded-[4px] border-line bg-surface text-right"
            dir="rtl"
          >
            <AlertDialogHeader>
              <AlertDialogTitle className="text-right font-display text-ink-900">
                هل أنت متأكد تماماً؟
              </AlertDialogTitle>
              <AlertDialogDescription className="text-right leading-relaxed text-ink-500">
                سيتم حذف المنتج &quot;{product.name}&quot; نهائياً من القائمة
                ولا يمكن التراجع عن هذا الإجراء.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="mt-4 flex flex-row-reverse gap-2">
              <AlertDialogAction
                onClick={() => onDelete(product._id)}
                className="rounded-[3px] border border-brand-800 bg-brand-700 font-bold text-white hover:bg-brand-800"
              >
                تأكيد الحذف
              </AlertDialogAction>
              <AlertDialogCancel className="mt-0 rounded-[3px] border-line bg-surface font-semibold text-ink-700 hover:bg-paper">
                إلغاء
              </AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
};

export default ProductsGrid;
