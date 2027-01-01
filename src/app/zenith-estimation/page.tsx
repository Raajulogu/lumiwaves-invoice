"use client";

import { useState, useRef, useEffect } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Download, Printer, Package } from "lucide-react";
import ToolHeader from "@/components/Header/Header";
import { ZenithProductPicker } from "@/components/ZenithProductPicker";
import {
    formatZenithProductDescription,
    type ZenithProduct,
} from "@/lib/zenith-products";

interface EstimateItem {
    id: string;
    description: string;
    quantity: number | string;
    unitPrice: number | string;
}

function numberToWords(num: number): string {
    if (isNaN(num) || num <= 0) return "Zero Rupees";

    const ones = [
        "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
        "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
        "Seventeen", "Eighteen", "Nineteen"
    ];
    const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

    function convertTwoDigits(n: number): string {
        if (n < 20) return ones[n];
        const t = tens[Math.floor(n / 10)];
        const o = ones[n % 10];
        return o ? `${t}-${o}` : t;
    }

    function convertThreeDigits(n: number): string {
        if (n === 0) return "";
        const hundred = Math.floor(n / 100);
        const rest = n % 100;
        let str = "";
        if (hundred > 0) {
            str += `${ones[hundred]} Hundred`;
        }
        if (rest > 0) {
            if (str) str += " ";
            str += convertTwoDigits(rest);
        }
        return str;
    }

    function convertIndianNumber(n: number): string {
        if (n === 0) return "";
        let str = "";

        const crore = Math.floor(n / 10000000);
        n %= 10000000;

        const lakh = Math.floor(n / 100000);
        n %= 100000;

        const thousand = Math.floor(n / 1000);
        n %= 1000;

        const remainder = n;

        if (crore > 0) {
            str += (crore >= 100 ? convertIndianNumber(crore) : (crore < 20 ? ones[crore] : convertTwoDigits(crore))) + " Crore ";
        }
        if (lakh > 0) {
            str += convertTwoDigits(lakh) + " Lakh ";
        }
        if (thousand > 0) {
            str += convertTwoDigits(thousand) + " Thousand ";
        }
        if (remainder > 0) {
            str += convertThreeDigits(remainder) + " ";
        }

        return str.trim();
    }

    const rounded = Math.round(num * 100) / 100;
    const rs = Math.floor(rounded);
    const p = Math.round((rounded - rs) * 100);

    let res = convertIndianNumber(rs);
    if (!res) res = "Zero";
    res += (rs === 1 ? " Rupee" : " Rupees");

    if (p > 0) {
        res += " and " + convertTwoDigits(p) + (p === 1 ? " Paisa" : " Paise");
    }

    return res;
}

/** Component for table cell: returns standard Input/Textarea on screen, clean text Div during PDF export */
function EditableCell({
    value,
    onChange,
    multiline = false,
    className = "",
    placeholder = "",
    type = "text",
    align = "left",
    isExportingPDF = false,
}: {
    value: string;
    onChange: (v: string) => void;
    multiline?: boolean;
    className?: string;
    placeholder?: string;
    type?: string;
    align?: "left" | "center" | "right";
    isExportingPDF?: boolean;
}) {
    const textAlign = align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left";
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (multiline && !isExportingPDF && textareaRef.current) {
            textareaRef.current.style.height = "auto";
            textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
        }
    }, [value, multiline, isExportingPDF]);

    if (isExportingPDF) {
        return (
            <div className={`text-[13px] font-medium text-black leading-snug py-0.5 w-full whitespace-pre-wrap break-words ${textAlign} ${className}`}>
                {value || ""}
            </div>
        );
    }

    if (multiline) {
        return (
            <Textarea
                ref={textareaRef}
                placeholder={placeholder}
                value={value}
                rows={1}
                onInput={(e) => {
                    e.currentTarget.style.height = "auto";
                    e.currentTarget.style.height = e.currentTarget.scrollHeight + "px";
                }}
                onChange={(e) => onChange(e.target.value)}
                className={`border-none p-1 h-auto min-h-[30px] w-full focus-visible:ring-0 shadow-none resize-none overflow-hidden text-[13px] leading-normal bg-transparent text-black font-medium ${textAlign} ${className}`}
            />
        );
    }

    return (
        <Input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`border-none p-1 h-7 w-full focus-visible:ring-0 rounded-none shadow-none text-[13px] leading-normal bg-transparent text-black font-medium ${textAlign} ${className}`}
        />
    );
}

const ZenithEstimationPage = () => {
    const printRef = useRef<HTMLDivElement>(null);

    const [quotationNumber, setQuotationNumber] = useState("");
    const [quotationDate, setQuotationDate] = useState("");
    const [customerDetails, setCustomerDetails] = useState("");
    const [isExportingPDF, setIsExportingPDF] = useState(false);
    const [amountInWords, setAmountInWords] = useState("");
    const [isCustomWords, setIsCustomWords] = useState(false);

    const [items, setItems] = useState<EstimateItem[]>([
        { id: "1", description: "", quantity: 1, unitPrice: 0 },
    ]);
    const [pickerOpen, setPickerOpen] = useState(false);
    const [pickerTargetRowId, setPickerTargetRowId] = useState<string | null>(null);

    useEffect(() => {
        const generateNumber = () => {
            return `Z${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`;
        };
        setQuotationNumber(generateNumber());

        const date = new Date();
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        setQuotationDate(`${dd}-${mm}-${yyyy}`);
    }, []);

    const addItem = () => {
        setItems([
            ...items,
            { id: Date.now().toString(), description: "", quantity: 1, unitPrice: 0 },
        ]);
    };

    const openAddFromCatalog = () => {
        setPickerTargetRowId(null);
        setPickerOpen(true);
    };

    const openSelectForRow = (id: string) => {
        setPickerTargetRowId(id);
        setPickerOpen(true);
    };

    const handleProductSelect = (product: ZenithProduct) => {
        const description = formatZenithProductDescription(product);
        const unitPrice = product.price ?? 0;

        if (pickerTargetRowId) {
            setItems((prev) =>
                prev.map((item) =>
                    item.id === pickerTargetRowId
                        ? { ...item, description, unitPrice }
                        : item
                )
            );
            return;
        }

        setItems((prev) => {
            if (
                prev.length === 1 &&
                prev[0].description.trim() === "" &&
                (parseFloat(String(prev[0].unitPrice)) || 0) === 0
            ) {
                return [{ ...prev[0], description, unitPrice }];
            }
            return [
                ...prev,
                {
                    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                    description,
                    quantity: 1,
                    unitPrice,
                },
            ];
        });
    };

    const removeItem = (id: string) => {
        if (items.length > 1) {
            setItems(items.filter((item) => item.id !== id));
        }
    };

    const updateItem = (id: string, field: keyof EstimateItem, value: string | number) => {
        setItems(
            items.map((item) =>
                item.id === id ? { ...item, [field]: value } : item
            )
        );
    };

    const calculateTotal = () => {
        return items.reduce(
            (sum, item) => {
                const qty = parseFloat(String(item.quantity)) || 0;
                const price = parseFloat(String(item.unitPrice)) || 0;
                return sum + qty * price;
            },
            0
        );
    };

    const total = calculateTotal();

    useEffect(() => {
        if (!isCustomWords) {
            setAmountInWords(numberToWords(total));
        }
    }, [total, isCustomWords]);

    const handleDownloadPDF = async () => {
        const element = printRef.current;
        if (!element) return;

        setIsExportingPDF(true);
        await new Promise((resolve) => setTimeout(resolve, 50));

        try {
            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                backgroundColor: "#ffffff",
                logging: false,
                scrollX: 0,
                scrollY: 0,
            });

            const pdf = new jsPDF("p", "mm", "a4");
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();

            const margin = 12; // mm on all four sides
            const contentW = pdfWidth - 2 * margin;
            const contentH = pdfHeight - 2 * margin;

            const canvasPageHeight = Math.floor((canvas.width / contentW) * contentH);

            const containerRect = element.getBoundingClientRect();
            const scaleRatio = canvas.height / element.offsetHeight;

            const breakableElements = Array.from(element.querySelectorAll(".avoid-break")) as HTMLElement[];
            const blockBounds = breakableElements.map((el) => {
                const rect = el.getBoundingClientRect();
                const top = (rect.top - containerRect.top) * scaleRatio;
                const bottom = (rect.bottom - containerRect.top) * scaleRatio;
                return { top, bottom, height: bottom - top };
            });

            const slices: { srcY: number; srcH: number }[] = [];
            let currentY = 0;

            while (currentY < canvas.height - 5) {
                const targetY = currentY + canvasPageHeight;

                if (targetY >= canvas.height) {
                    slices.push({ srcY: currentY, srcH: canvas.height - currentY });
                    break;
                }

                let adjustedY = targetY;
                for (const block of blockBounds) {
                    if (block.top < targetY && block.bottom > targetY) {
                        if (block.top > currentY + 30 && block.height <= canvasPageHeight) {
                            adjustedY = Math.min(adjustedY, block.top);
                        }
                    }
                }

                const srcH = Math.max(1, adjustedY - currentY);
                slices.push({ srcY: currentY, srcH });
                currentY = adjustedY;
            }

            for (let pageIndex = 0; pageIndex < slices.length; pageIndex++) {
                if (pageIndex > 0) pdf.addPage();

                const { srcY, srcH } = slices[pageIndex];

                const pageCanvas = document.createElement("canvas");
                pageCanvas.width = canvas.width;
                pageCanvas.height = canvasPageHeight;
                const ctx = pageCanvas.getContext("2d");
                if (!ctx) continue;

                ctx.fillStyle = "#ffffff";
                ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
                ctx.drawImage(canvas, 0, srcY, canvas.width, srcH, 0, 0, canvas.width, srcH);

                pdf.addImage(pageCanvas.toDataURL("image/png"), "PNG", margin, margin, contentW, contentH);
            }

            pdf.save(`${quotationNumber}.pdf`);
        } finally {
            setIsExportingPDF(false);
        }
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6 pb-24">
            <ToolHeader brandName="Zenith Automation" title="Zenith Estimation / Quotation" subtitle="Create project quotations" />

            {/* Controls */}
            <div className="max-w-7xl mx-auto mb-6 flex justify-end gap-3">
                <Button onClick={handlePrint} variant="outline">
                    <Printer className="w-4 h-4 mr-2" /> Print
                </Button>
                <Button onClick={handleDownloadPDF}>
                    <Download className="w-4 h-4 mr-2" /> Download PDF
                </Button>
            </div>

            {/* ESTIMATION DOCUMENT */}
            <div id="print-area">
            <div
                ref={printRef}
                className={`max-w-4xl mx-auto bg-white text-sm text-black ${
                    isExportingPDF ? "p-0 shadow-none" : "p-10 shadow-lg"
                }`}
                style={{ minHeight: isExportingPDF ? undefined : '297mm' }}
            >
                {/* COMPANY HEADER BLOCK */}
                <div className="avoid-break text-center text-xl font-medium py-3">
                    Estimate
                </div>

                {/* Main Header Table */}
                <table className="avoid-break w-full table-fixed border border-black text-sm border-collapse">
                    <tbody>
                        <tr>
                            <td className="border-r border-black p-4 w-[60%] align-top">
                                <div className="flex gap-4 items-start">
                                    <div className="w-32 h-20 flex-shrink-0 flex items-center justify-center bg-black rounded-sm p-1.5 overflow-hidden mt-0.5">
                                        <img
                                            src="/zenith-logo.jpg"
                                            alt="Zenith Automation Logo"
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <div className="text-[13px] leading-snug flex flex-col gap-1 min-w-0 break-words">
                                        <h1 className="text-xl font-medium uppercase text-black mb-1">
                                            ZENITH AUTOMATION
                                        </h1>
                                        <p>Smart Living, Simplified</p>
                                        <br />
                                        <p>No:64 Murugan Koil Street, North Bharathipuram</p>
                                        <p>Shanmugapuram, Pondicherry - 605009</p>
                                        <p>Phone: +91 81227 92806</p>
                                        <p>Email: zenithautomation1@gmail.com</p>
                                    </div>
                                </div>
                            </td>
                            <td className="w-[40%] p-0 align-top">
                                <table className="w-full table-fixed border-collapse">
                                    <tbody>
                                        <tr>
                                            <td className="border-b border-black p-3 w-1/2 align-top">
                                                <p className="text-gray-800 text-[11px] mb-1 font-medium">Quotation No</p>
                                                {isExportingPDF ? (
                                                    <p className="font-semibold text-[13px] text-black break-words">{quotationNumber}</p>
                                                ) : (
                                                    <Input
                                                        value={quotationNumber}
                                                        onChange={(e) => setQuotationNumber(e.target.value)}
                                                        className="border border-gray-300 rounded px-1.5 h-7 font-semibold focus-visible:ring-1 text-[13px] w-full bg-white"
                                                    />
                                                )}
                                            </td>
                                            <td className="border-b border-l border-black p-3 w-1/2 align-top">
                                                <p className="text-gray-800 text-[11px] mb-1 font-medium">Quotation Date</p>
                                                {isExportingPDF ? (
                                                    <p className="font-semibold text-[13px] text-black break-words">{quotationDate}</p>
                                                ) : (
                                                    <Input
                                                        type="text"
                                                        value={quotationDate}
                                                        onChange={(e) => setQuotationDate(e.target.value)}
                                                        className="border border-gray-300 rounded px-1.5 h-7 font-semibold focus-visible:ring-1 text-[13px] w-full bg-white"
                                                    />
                                                )}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td colSpan={2} className="p-3 min-h-[60px] align-top">
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <table className="avoid-break w-full table-fixed border-x border-b border-black text-sm mb-4 border-collapse">
                    <tbody>
                        <tr>
                            <td className="p-3 align-top min-h-[60px]">
                                <p className="text-gray-800 text-[11px] mb-1 font-medium">Estimate For</p>
                                {isExportingPDF ? (
                                    <div className="text-[13px] font-medium text-black leading-snug whitespace-pre-wrap break-words">{customerDetails || " "}</div>
                                ) : (
                                    <Textarea
                                        placeholder="Customer Details"
                                        value={customerDetails}
                                        onChange={(e) => setCustomerDetails(e.target.value)}
                                        onInput={(e) => {
                                            e.currentTarget.style.height = "auto";
                                            e.currentTarget.style.height = e.currentTarget.scrollHeight + "px";
                                        }}
                                        className="border border-gray-300 rounded p-1.5 min-h-[40px] font-medium focus-visible:ring-1 text-[13px] w-full bg-white text-black"
                                    />
                                )}
                            </td>
                        </tr>
                    </tbody>
                </table>

                {/* ITEMS TABLE */}
                <table className="w-full table-fixed border border-black text-sm border-collapse">
                    <thead className="bg-[#fcfcfc]">
                        <tr className="avoid-break">
                            <th className="border-b border-r border-black p-2 text-center w-[6%] text-[13px] font-medium align-middle">#</th>
                            <th className={`border-b border-r border-black p-2 text-left text-[13px] font-medium align-middle ${isExportingPDF ? "w-[46%]" : "w-[42%]"}`}>Description</th>
                            <th className="border-b border-r border-black p-2 text-center w-[10%] text-[13px] font-medium align-middle">Qty</th>
                            <th className={`border-b border-r border-black p-2 text-right text-[13px] font-medium align-middle ${isExportingPDF ? "w-[18%]" : "w-[17%]"}`}>Unit Price</th>
                            <th className={`border-b border-black p-2 text-right text-[13px] font-medium align-middle ${isExportingPDF ? "w-[20%] border-r-0" : "w-[19%] border-r"}`}>Amount</th>
                            {!isExportingPDF && (
                                <th className="border-b border-black p-2 w-[6%] print:hidden align-middle" data-html2canvas-ignore="true"></th>
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item, index) => (
                            <tr key={item.id} className="avoid-break align-top">
                                <td className="border-b border-r border-black p-2 text-center align-top text-[13px] font-medium">
                                    {index + 1}
                                </td>
                                <td className="border-b border-r border-black p-2 align-top break-words">
                                    {!isExportingPDF && (
                                        <div className="mb-1 print:hidden" data-html2canvas-ignore="true">
                                            <button
                                                type="button"
                                                onClick={() => openSelectForRow(item.id)}
                                                className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded px-2 py-0.5 transition-colors"
                                            >
                                                <Package className="w-3 h-3" />
                                                Select from catalog
                                            </button>
                                        </div>
                                    )}
                                    <EditableCell
                                        isExportingPDF={isExportingPDF}
                                        multiline
                                        placeholder="Select a product or enter description"
                                        value={item.description}
                                        onChange={(v) => updateItem(item.id, "description", v)}
                                    />
                                </td>
                                <td className="border-b border-r border-black p-2 align-top">
                                    <EditableCell
                                        isExportingPDF={isExportingPDF}
                                        type="text"
                                        align="center"
                                        placeholder="1"
                                        value={String(item.quantity ?? "")}
                                        onChange={(v) => updateItem(item.id, "quantity", v)}
                                    />
                                </td>
                                <td className="border-b border-r border-black p-2 align-top">
                                    <EditableCell
                                        isExportingPDF={isExportingPDF}
                                        type="text"
                                        align="right"
                                        placeholder="0"
                                        value={String(item.unitPrice ?? "")}
                                        onChange={(v) => updateItem(item.id, "unitPrice", v)}
                                    />
                                </td>
                                <td className={`border-b border-black p-2 text-right text-[13px] align-top font-medium break-words ${isExportingPDF ? "border-r-0" : "border-r"}`}>
                                    ₹{((parseFloat(String(item.quantity)) || 0) * (parseFloat(String(item.unitPrice)) || 0)).toFixed(2)}
                                </td>
                                {!isExportingPDF && (
                                    <td className="border-b border-black p-2 text-center align-top print:hidden" data-html2canvas-ignore="true">
                                        <button onClick={() => removeItem(item.id)} className="inline-flex items-center justify-center">
                                            <Trash2 className="w-4 h-4 text-red-500 hover:text-red-700" />
                                        </button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* ADD ITEM BUTTONS */}
                {!isExportingPDF && (
                    <div className="mb-4 mt-2 flex flex-col sm:flex-row gap-2 print:hidden" data-html2canvas-ignore="true">
                        <Button onClick={openAddFromCatalog} className="flex-1 bg-black hover:bg-gray-800 text-white">
                            <Package className="w-4 h-4 mr-2" /> Add from Product Catalog
                        </Button>
                        <Button onClick={addItem} variant="outline" className="flex-1 border-dashed bg-white">
                            <Plus className="w-4 h-4 mr-2" /> Add Custom Item
                        </Button>
                    </div>
                )}

                {/* FOOTER TOTALS */}
                <table className={`avoid-break w-full table-fixed border border-black text-sm border-collapse mb-8 ${isExportingPDF ? "border-t-0" : ""}`}>
                    <tbody>
                        <tr>
                            <td className="border-r border-b border-black p-3 w-[60%] align-top break-words">
                                <p className="text-gray-800 text-[11px] mb-1 font-medium">Estimate Amount in Words</p>
                                <EditableCell
                                    isExportingPDF={isExportingPDF}
                                    value={amountInWords}
                                    onChange={(val) => {
                                        if (val.trim() === "") {
                                            setIsCustomWords(false);
                                            setAmountInWords(numberToWords(calculateTotal()));
                                        } else {
                                            setIsCustomWords(true);
                                            setAmountInWords(val);
                                        }
                                    }}
                                    className="font-semibold text-black leading-snug"
                                    placeholder="Amount in words..."
                                />
                            </td>
                            <td className="border-b border-black p-3 w-[40%] align-top">
                                <p className="text-[11px] text-gray-800 mb-2">Amounts</p>
                                <div className="flex justify-between items-center font-semibold text-black text-[13px]">
                                    <span>Total</span>
                                    <span>₹{calculateTotal().toFixed(2)}</span>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td className="border-r border-black p-3 align-top">
                                <div className="min-h-[84px]">
                                    <p className="text-gray-800 text-[11px] mb-1 inline">For payment contact : </p>
                                    <span className="text-black font-semibold text-[11px]">+91 81227 92806</span>
                                </div>
                            </td>
                            <td className="p-3 align-top text-center">
                                <div className="flex flex-col justify-between min-h-[84px]">
                                    <p className="text-black text-[10px] font-semibold mt-1">For: ZENITH AUTOMATION</p>
                                    <p className="text-[10px] text-gray-800 mb-1">Authorized Signatory</p>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>

                {/* TERMS AND CONDITIONS */}
                <div className="avoid-break border border-black p-4 text-[11px] mb-4">
                    <p className="font-semibold mb-2 uppercase text-black">Terms &amp; Conditions</p>
                    <div className="flex flex-col gap-1 text-black">
                        {[
                            "This quotation is valid for 15 days from the date issued.",
                            "50% advance payment is required to confirm the order.",
                            "Balance payment must be made upon project completion.",
                            "Installation timeline depends on site readiness and material availability.",
                            "Warranty will be provided as per manufacturer policy.",
                            "Any additional work outside this quotation will be charged separately.",
                        ].map((line, i) => (
                            <div key={i} className="flex gap-2 leading-snug">
                                <span className="flex-shrink-0 font-medium">{i + 1}.</span>
                                <span>{line}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            </div>

            <ZenithProductPicker
                open={pickerOpen}
                onClose={() => setPickerOpen(false)}
                onSelect={handleProductSelect}
                mode={pickerTargetRowId ? "select" : "add"}
            />
        </div>
    );
};

export default ZenithEstimationPage;
