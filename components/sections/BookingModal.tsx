"use client";

import * as React from "react";
import { X, Calendar, MapPin, CheckCircle, ArrowRight, ArrowLeft, Send, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type BookingModalProps = {
  isOpen: boolean;
  onClose: () => void;
  car: {
    id: string;
    name: string;
    pricePerDay: number;
    image: string;
  } | null;
  searchData?: {
    pickupLocation: string;
    returnLocation: string;
    pickupDate: string;
    returnDate: string;
  };
};

export function BookingModal({ isOpen, onClose, car, searchData }: BookingModalProps) {
  const [step, setStep] = React.useState(1);
  const [formData, setFormData] = React.useState({
    pickupLocation: "osh-center",
    returnLocation: "osh-center",
    pickupDate: "",
    returnDate: "",
    fullName: "",
    phone: "",
    messenger: "whatsapp",
  });

  const [days, setDays] = React.useState(1);
  const [totalPrice, setTotalPrice] = React.useState(0);

  // Sync initial search data when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setStep(1);
      const today = new Date();
      const tomorrow = new Date();
      tomorrow.setDate(today.getDate() + 2);

      setFormData((prev) => ({
        ...prev,
        pickupLocation: searchData?.pickupLocation || "osh-center",
        returnLocation: searchData?.returnLocation || "osh-center",
        pickupDate: searchData?.pickupDate || today.toISOString().split("T")[0],
        returnDate: searchData?.returnDate || tomorrow.toISOString().split("T")[0],
      }));
    }
  }, [isOpen, searchData]);

  // Calculate days and total price
  React.useEffect(() => {
    if (formData.pickupDate && formData.returnDate) {
      const start = new Date(formData.pickupDate);
      const end = new Date(formData.returnDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
      setDays(diffDays);
      if (car) {
        let discount = 1;
        if (diffDays >= 5) discount = 0.85; // 15% discount for 5+ days
        else if (diffDays >= 3) discount = 0.90; // 10% discount for 3+ days
        
        setTotalPrice(Math.round(diffDays * car.pricePerDay * discount));
      }
    }
  }, [formData.pickupDate, formData.returnDate, car]);

  const handleNext = () => setStep((s) => s + 1);
  const handlePrev = () => setStep((s) => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.fullName.trim() && formData.phone.trim()) {
      setStep(3); // Success step
    }
  };

  const getFriendlyLocation = (val: string) => {
    if (val === "osh-center") return "Ош — центр";
    if (val === "osh-airport") return "Аэропорт Ош";
    if (val === "osh-bazaar") return "Ош — Жайма базар";
    return val;
  };

  if (!car) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Dark blurred background overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 250 }}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200/50 bg-white shadow-2xl backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/90 text-slate-900 dark:text-slate-100 z-10"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 p-6 dark:border-slate-800">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-500">Бронирование автомобиля</span>
                <h3 className="text-xl font-bold mt-0.5">{car.name}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Steps indicator */}
            {step < 3 && (
              <div className="flex border-b border-slate-100 bg-slate-50/50 px-6 py-3 text-xs font-bold text-slate-500 dark:border-slate-800 dark:bg-slate-950/20">
                <span className={step === 1 ? "text-brand-500" : "text-slate-400"}>1. Параметры аренды</span>
                <ArrowRight className="mx-2 h-3.5 w-3.5" />
                <span className={step === 2 ? "text-brand-500" : "text-slate-400"}>2. Личные данные</span>
              </div>
            )}

            {/* Modal Content */}
            <div className="p-6">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="modal-pickup-location">Место получения</Label>
                        <select
                          id="modal-pickup-location"
                          value={formData.pickupLocation}
                          onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                          className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:focus:border-brand-500"
                        >
                          <option value="osh-center">Ош — центр</option>
                          <option value="osh-airport">Аэропорт Ош</option>
                          <option value="osh-bazaar">Ош — Жайма базар</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="modal-return-location">Место возврата</Label>
                        <select
                          id="modal-return-location"
                          value={formData.returnLocation}
                          onChange={(e) => setFormData({ ...formData, returnLocation: e.target.value })}
                          className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:focus:border-brand-500"
                        >
                          <option value="osh-center">Ош — центр</option>
                          <option value="osh-airport">Аэропорт Ош</option>
                          <option value="osh-bazaar">Ош — Жайма базар</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="modal-pickup-date">Дата получения</Label>
                        <Input
                          id="modal-pickup-date"
                          type="date"
                          value={formData.pickupDate}
                          onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="modal-return-date">Дата возврата</Label>
                        <Input
                          id="modal-return-date"
                          type="date"
                          value={formData.returnDate}
                          onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                        />
                      </div>
                    </div>

                    {/* Price calculation panel */}
                    <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/40">
                      <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400">
                        <span>Тариф автомобиля</span>
                        <span>{car.pricePerDay} сом/сут</span>
                      </div>
                      <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400 mt-1">
                        <span>Срок аренды</span>
                        <span>{days} {days === 1 ? "день" : days < 5 ? "дня" : "дней"}</span>
                      </div>
                      {days >= 3 && (
                        <div className="flex justify-between text-sm text-emerald-600 dark:text-emerald-400 mt-1">
                          <span>Скидка за длительность</span>
                          <span>{days >= 5 ? "-15%" : "-10%"}</span>
                        </div>
                      )}
                      <div className="border-t border-slate-200 mt-3 pt-3 flex justify-between items-baseline dark:border-slate-800">
                        <span className="font-bold">Итоговая стоимость:</span>
                        <span className="text-2xl font-extrabold text-brand-500">{totalPrice.toLocaleString("ru-RU")} сом</span>
                      </div>
                    </div>

                    <Button onClick={handleNext} className="w-full mt-4">
                      Продолжить
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </motion.div>
                )}

                {step === 2 && (
                  <form key="step-2" onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="modal-name">ФИО водителя</Label>
                        <Input
                          id="modal-name"
                          required
                          value={formData.fullName}
                          placeholder="Иванов Иван Иванович"
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="modal-phone">Номер телефона (с WhatsApp)</Label>
                        <Input
                          id="modal-phone"
                          type="tel"
                          required
                          value={formData.phone}
                          placeholder="+996 (777) 12-34-56"
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label>Удобный способ связи</Label>
                        <div className="grid grid-cols-2 gap-3 mt-1">
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, messenger: "whatsapp" })}
                            className={`flex items-center justify-center gap-2 rounded-xl py-3 border text-sm font-semibold transition-all ${
                              formData.messenger === "whatsapp"
                                ? "bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400"
                                : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
                            }`}
                          >
                            <Send className="h-4 w-4" />
                            WhatsApp
                          </button>
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, messenger: "call" })}
                            className={`flex items-center justify-center gap-2 rounded-xl py-3 border text-sm font-semibold transition-all ${
                              formData.messenger === "call"
                                ? "bg-brand-500/10 border-brand-500 text-brand-600 dark:text-brand-400"
                                : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
                            }`}
                          >
                            <PhoneCall className="h-4 w-4" />
                            Звонок
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl bg-slate-50/50 p-4 border border-slate-100 text-xs leading-relaxed text-slate-500 dark:bg-slate-950/20 dark:border-slate-800 dark:text-slate-400">
                      Нажимая «Подтвердить», вы соглашаетесь с обработкой персональных данных. Наш менеджер подготовит договор и свяжется с вами по указанному номеру.
                    </div>

                    <div className="flex gap-3 pt-2">
                      <Button type="button" variant="outline" onClick={handlePrev} className="flex-1">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Назад
                      </Button>
                      <Button type="submit" className="flex-1">
                        Подтвердить заказ
                      </Button>
                    </div>
                  </form>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-6 space-y-5"
                  >
                    <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
                      <CheckCircle className="h-10 w-10 animate-bounce" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 dark:text-slate-50">Заказ успешно оформлен!</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-sm mx-auto leading-relaxed">
                        Спасибо, <span className="font-semibold text-slate-900 dark:text-slate-100">{formData.fullName}</span>! Мы забронировали для вас <span className="font-semibold text-slate-900 dark:text-slate-100">{car.name}</span>.
                      </p>
                    </div>

                    <div className="max-w-sm mx-auto text-left rounded-2xl bg-slate-50 p-5 dark:bg-slate-950/30 text-xs space-y-2 dark:text-slate-300">
                      <div className="flex justify-between border-b border-slate-100 pb-2 dark:border-slate-800 font-semibold">
                        <span>Номер брони:</span>
                        <span className="text-brand-500">#OR-{Math.floor(1000 + Math.random() * 9000)}</span>
                      </div>
                      <div className="flex justify-between pt-1">
                        <span>Период аренды:</span>
                        <span>{formData.pickupDate} — {formData.returnDate} ({days} сут.)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Место получения:</span>
                        <span>{getFriendlyLocation(formData.pickupLocation)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Связь через:</span>
                        <span className="capitalize">{formData.messenger === "whatsapp" ? "WhatsApp" : "Телефонный звонок"}</span>
                      </div>
                      <div className="flex justify-between font-semibold pt-2 text-sm border-t border-slate-100 dark:border-slate-800">
                        <span>К оплате на месте:</span>
                        <span className="text-slate-950 dark:text-slate-100">{totalPrice.toLocaleString("ru-RU")} сом</span>
                      </div>
                    </div>

                    <Button onClick={onClose} className="w-full max-w-xs mt-4">
                      Отлично
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
