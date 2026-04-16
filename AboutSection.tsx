"use client";

import { Shield, Sparkles, Palette, Shirt } from "lucide-react";
import Link from "next/link";

const infoCards = [
  {
    icon: Shield,
    title: "החוויה במועדון",
    description:
      "המועדון, כמועדון הראשון בישראל והמוביל בתחומו בארץ ובעולם, מספק חוויה אולטימטיבית ומעניק כרטיס כניסה לעולם של הנאה חושית וגופנית משכרת. המועדון פועל ויוצר את אירועיו על פי קוד הבד״מ העולמי.",
    link: "#",
    linkText: "קראו עוד",
  },
  {
    icon: Sparkles,
    title: "כלי איכותי ויחודי",
    description:
      "כבר שנים רבות המועדון מספק תחושה של 'בית' המאפשרת לכם ליהנות מפתיחות ולחקור את המיניות שלכם באוויר סקסי, מאפשרת והרפתקנית. בכל המסיבות במועדון ישנה השקעה רבה במוזיקה מגוונת ומיוחדת.",
    link: "#",
    linkText: "גלו עוד",
  },
  {
    icon: Shirt,
    title: "דרס קוד",
    description:
      "הכניסה למסיבות מחייבת עמידה בקוד לבוש (קישור לדף 'נהלי המועדון'), שם יפורט הדרס קוד המותר והמומלץ שכולל בגדי קינקי ופטישיסטי, עם דרישת מינימום של לבוש מכובד בצבע שחור.",
    link: "#",
    linkText: "לנהלי המועדון",
  },
  {
    icon: Shield,
    title: "יצירת מרחב בטוח",
    description:
      "מרחב בטוח לבלייניים הוא העיקרון המנחה והחשוב ביותר עבורנו. אנחנו מכשירים ומעסיקים צוות גדול של מאבטחים חיצוניים ופנימיים שמטרתם לשמור על המרחב של כל המבלות והמבלים במועדון.",
    link: "#",
    linkText: "קראו עוד על המרחב הבטוח",
  },
  {
    icon: Palette,
    title: "אמנות",
    description:
      "אנחנו מאמינים בביטוי אמנותי ומקדמים אומנים בפלטפורמות שלנו על ידי שילוב אומנות בתכנים. ציירים, צלמים, פסלים, אנשי תפאורה, מעצבים, פרפורמרים ואמנים נוספים מכל תחום מופיעים במועדון במסיבות השונות.",
    link: "#",
    linkText: "לעמוד הגלריות",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-[#0a0a0b]">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-primary" />
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            קצת עלינו
          </h2>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-primary" />
        </div>

        {/* Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {infoCards.map((card, index) => (
            <div
              key={index}
              className="border-2 border-primary/50 hover:border-primary p-6 bg-[#0f0f10] rounded-sm card-hover border-glow"
            >
              <div className="flex items-center gap-3 mb-4">
                <card.icon className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold text-white">{card.title}</h3>
              </div>
              <p className="text-gray-400 leading-relaxed mb-4 text-sm">
                {card.description}
              </p>
              {card.link && (
                <Link
                  href={card.link}
                  className="text-primary hover:text-primary/80 text-sm underline underline-offset-4 transition-colors"
                >
                  {card.linkText}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
