import type { Bi } from "@/lib/content";

// Buyer guidance for the services already listed on the site.
export const serviceGuides: Record<string, { fit: Bi; prepare: Bi }> = {
  "full-finishing": {
    fit: { en: "Consider full finishing when several trades need to work in sequence and you want to plan the space through handover.", ar: "يناسب التشطيب المتكامل المشاريع التي تتطلب تنسيق عدة أعمال متتابعة حتى التسليم." },
    prepare: { en: "Bring a floor plan, photos of the current condition, and a list of rooms. Identify any work already completed and finishes you want to keep.", ar: "جهّز مخطط الوحدة وصور حالتها الحالية وقائمة بالغرف. حدّد الأعمال المنفّذة والتشطيبات التي ترغب في الإبقاء عليها." },
  },
  "interior-design": {
    fit: { en: "Start here if the layout, furniture placement or material choices are still undecided and you want to visualize the space before work starts.", ar: "ابدأ بالتصميم الداخلي إذا لم تحسم توزيع الفراغات أو الأثاث أو الخامات وتريد رؤية المساحة قبل التنفيذ." },
    prepare: { en: "Share dimensions, preferred styles and how each room will be used. Flag furniture you plan to keep and storage or lighting requirements.", ar: "شارك الأبعاد والطابع المفضّل وطريقة استخدام كل غرفة. اذكر الأثاث الذي ستحتفظ به واحتياجات التخزين والإضاءة." },
  },
  "gypsum-and-ceilings": {
    fit: { en: "Use this scope to discuss ceiling levels, integrated lighting or lightweight partitions that organize the room.", ar: "ناقش ضمن هذه الخدمة مناسيب الأسقف والإضاءة المدمجة والقواطع الخفيفة التي تنظّم الفراغ." },
    prepare: { en: "Share ceiling heights and the locations of fixtures and access panels. Note any air conditioning, ventilation or electrical equipment that needs clearance.", ar: "شارك ارتفاعات الأسقف ومواقع وحدات الإضاءة وفتحات الصيانة، واذكر معدات التكييف والتهوية والكهرباء التي تحتاج إلى فراغ كافٍ." },
  },
  "kitchens-and-dressing": {
    fit: { en: "Plan this separately when cabinetry, storage capacity and appliance placement will determine how well the room works.", ar: "خطّط لهذه الخدمة إذا كانت الخزائن وسعة التخزين ومواقع الأجهزة عوامل أساسية في استخدام الغرفة." },
    prepare: { en: "Bring appliance dimensions, wall measurements and existing plumbing or electrical points. For dressing rooms, list what needs hanging space, shelving or drawers.", ar: "جهّز مقاسات الأجهزة والجدران ومواقع المياه والكهرباء. وفي غرف الملابس، حدّد ما يحتاج إلى تعليق أو أرفف أو أدراج." },
  },
  "paint-and-wall-finishes": {
    fit: { en: "Use this scope to compare paint, wallpaper and other finishes according to room use, lighting and maintenance needs.", ar: "قارن بين الدهانات وورق الجدران والتشطيبات الأخرى حسب استخدام الغرفة وإضاءتها واحتياجات الصيانة." },
    prepare: { en: "Share photos in daylight and artificial light. Flag damp spots, cracks or previous finishes, since surface condition affects preparation.", ar: "شارك صوراً في ضوء النهار والإضاءة الصناعية. اذكر الرطوبة أو الشروخ أو التشطيبات السابقة لأن حالة السطح تؤثر في التجهيز." },
  },
  "construction-works": {
    fit: { en: "Begin with a scope discussion if the project includes renovation, changes to existing construction or work requiring coordination before finishes.", ar: "ابدأ بمناقشة نطاق العمل إذا كان المشروع يشمل تجديداً أو تعديلاً في المبنى القائم أو أعمالاً تحتاج إلى تنسيق قبل التشطيب." },
    prepare: { en: "Share available drawings, existing site conditions and any building management restrictions. Raise proposed structural changes early so they can be assessed.", ar: "شارك الرسومات المتاحة وحالة الموقع واشتراطات إدارة المبنى. اطرح التعديلات الإنشائية المقترحة مبكراً لتقييمها." },
  },
};

export function hasServiceGuide(slug: string | undefined): slug is string {
  return Boolean(slug && Object.hasOwn(serviceGuides, slug));
}
