"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAreas } from "@/hooks/useAreas";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Edit, Loader2, MapPinned } from "lucide-react";

const areaSchema = z.object({
  name: z.string().min(2, "اسم المنطقة مطلوب"),
  deliveryPrice: z.string().min(1, "سعر التوصيل مطلوب"),
});

type AreaFormValues = z.infer<typeof areaSchema>;

export default function EditAreaPopUp({ area }: { area: any }) {
  const [isOpen, setIsOpen] = useState(false);
  const { updateArea, isUpdating } = useAreas();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AreaFormValues>({
    resolver: zodResolver(areaSchema),
    defaultValues: {
      name: area.name || "",
      deliveryPrice: String(area.deliveryPrice ?? ""),
    },
  });

  // إعادة تعبئة النموذج بأحدث بيانات المنطقة عند كل فتح
  useEffect(() => {
    if (isOpen) {
      reset({
        name: area.name || "",
        deliveryPrice: String(area.deliveryPrice ?? ""),
      });
    }
  }, [isOpen, area.name, area.deliveryPrice, reset]);

  const onSubmit = (data: AreaFormValues) => {
    updateArea(
      {
        id: area._id,
        data: {
          name: data.name,
          deliveryPrice: Number(data.deliveryPrice),
        },
      },
      { onSuccess: () => setIsOpen(false) },
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-9 w-9 rounded-[3px] border-transparent bg-transparent p-0 text-ink-400 transition-colors hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
          title="تعديل المنطقة"
        >
          <Edit className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle className="text-right flex items-center gap-2">
            <MapPinned className="h-5 w-5 text-brand-600" />
            تعديل منطقة: {area.name}
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 pt-4 text-right"
          dir="rtl"
        >
          <div className="space-y-2">
            <Label htmlFor="edit-area-name">اسم المنطقة</Label>
            <Input id="edit-area-name" {...register("name")} />
            {errors.name && (
              <p className="text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-area-price">سعر التوصيل (ج.م)</Label>
            <Input
              id="edit-area-price"
              type="number"
              step="0.5"
              min="0"
              {...register("deliveryPrice")}
            />
            {errors.deliveryPrice && (
              <p className="text-xs text-red-500">
                {errors.deliveryPrice.message}
              </p>
            )}
            <p className="text-xs text-ink-500">
              السعر الجديد يطبق على الطلبات الجديدة فقط.
            </p>
          </div>

          <Button
            type="submit"
            className="w-full bg-brand-600 hover:bg-brand-700"
            disabled={isUpdating}
          >
            {isUpdating ? (
              <>
                <Loader2 className="ml-2 h-4 w-4 animate-spin" /> جاري الحفظ...
              </>
            ) : (
              "حفظ التعديل"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
