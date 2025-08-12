"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "en" | "uz" | "ru"

type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Translations for all supported languages
const translations = {
  en: {
    // Common
    "app.name": "MedConsult Uzbekistan",
    "app.tagline": "Qualified Medical Care at Your Fingertips",

    // Navigation
    "nav.home": "Home",
    "nav.doctors": "Doctors",
    "nav.how_it_works": "How It Works",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.login": "Log in",
    "nav.signup": "Sign up",

    // Home Page
    "home.hero.title": "Qualified Medical Care at Your Fingertips",
    "home.hero.description":
      "Connect with experienced doctors in Uzbekistan for online consultations, store your medical data securely, and get medications delivered to your door.",
    "home.hero.get_started": "Get Started",
    "home.hero.find_doctor": "Find a Doctor",

    "home.features.title": "Key Features",
    "home.features.subtitle": "Our platform provides comprehensive healthcare solutions for patients and doctors",

    "home.feature.consultations.title": "Online Consultations",
    "home.feature.consultations.description":
      "Connect with doctors via chat or video calls for immediate medical advice",

    "home.feature.data.title": "Secure Medical Data",
    "home.feature.data.description": "Store your medical history, test results, and prescriptions securely",

    "home.feature.medication.title": "Medication Delivery",
    "home.feature.medication.description": "Order prescribed medications online and get them delivered to your door",

    "home.feature.ratings.title": "Doctor Ratings",
    "home.feature.ratings.description": "Find the best doctors based on verified patient reviews and ratings",

    "home.feature.ai.title": "AI Diagnostics",
    "home.feature.ai.description": "Get preliminary diagnosis using our advanced AI technology",

    "home.feature.availability.title": "24/7 Availability",
    "home.feature.availability.description": "Access medical help anytime, anywhere, especially in remote areas",

    "home.how_it_works.title": "How It Works",
    "home.how_it_works.subtitle": "Simple steps to get the medical care you need",

    "home.how_it_works.step1.title": "Create an Account",
    "home.how_it_works.step1.description":
      "Sign up as a patient, doctor, or pharmacy to access our platform's features",

    "home.how_it_works.step2.title": "Find a Doctor",
    "home.how_it_works.step2.description": "Search for doctors by specialty, rating, experience, or location",

    "home.how_it_works.step3.title": "Get Consultation",
    "home.how_it_works.step3.description": "Book an appointment and receive medical advice through chat or video call",

    "home.testimonials.title": "What Our Users Say",
    "home.testimonials.subtitle": "Hear from patients and doctors who use our platform",

    "home.cta.title": "Ready to Transform Healthcare in Uzbekistan?",
    "home.cta.subtitle": "Join thousands of patients and doctors already using our platform",
    "home.cta.signup": "Sign Up Now",
    "home.cta.learn_more": "Learn More",

    // About Page
    "about.title": "About MedConsult Uzbekistan",
    "about.description":
      "We're on a mission to transform healthcare in Uzbekistan by connecting patients with qualified doctors through technology.",
    "about.founded":
      "Founded in 2023, MedConsult aims to bridge the gap between patients and healthcare providers, especially in remote areas where access to quality healthcare is limited.",

    "about.mission.title": "Our Mission",
    "about.mission.description":
      "To provide accessible, affordable, and high-quality healthcare services to all citizens of Uzbekistan, regardless of their location, through innovative technology and a network of dedicated healthcare professionals.",

    "about.vision.title": "Our Vision",
    "about.vision.description":
      "To become the leading telemedicine platform in Central Asia, revolutionizing healthcare delivery and improving health outcomes for millions of people through technology-enabled care.",

    "about.why_choose.title": "Why Choose MedConsult",

    "about.why_choose.doctors.title": "Qualified Doctors",
    "about.why_choose.doctors.description":
      "All doctors on our platform are verified professionals with proper credentials and experience.",

    "about.why_choose.security.title": "Secure Platform",
    "about.why_choose.security.description":
      "Your medical data is encrypted and protected with the highest security standards.",

    "about.why_choose.convenience.title": "Convenience",
    "about.why_choose.convenience.description":
      "Access healthcare services 24/7 from the comfort of your home, saving time and travel.",

    "about.team.title": "Our Leadership Team",

    "about.team.ceo.name": "Dr. Alisher Usmanov",
    "about.team.ceo.role": "Founder & CEO",
    "about.team.ceo.bio": "Cardiologist with 20+ years of experience and a passion for healthcare innovation.",

    "about.team.cto.name": "Nodira Karimova",
    "about.team.cto.role": "Chief Technology Officer",
    "about.team.cto.bio": "Tech leader with experience building healthcare platforms across Central Asia.",

    "about.team.medical.name": "Dr. Rustam Azimov",
    "about.team.medical.role": "Medical Director",
    "about.team.medical.bio": "Specialist in telemedicine implementation and medical quality assurance.",

    "about.story.title": "Our Story",
    "about.story.p1":
      "MedConsult was born from a simple observation: many people in Uzbekistan, especially in remote areas, struggle to access quality healthcare. Our founder, Dr. Alisher Usmanov, experienced this firsthand while working as a cardiologist in Tashkent.",
    "about.story.p2":
      "After seeing patients who had traveled for hours just for a short consultation, he envisioned a platform that could connect patients with doctors remotely, saving time and making healthcare more accessible.",
    "about.story.p3":
      "In 2023, with a team of dedicated healthcare professionals and technology experts, MedConsult was launched with the goal of revolutionizing healthcare delivery in Uzbekistan.",
    "about.story.p4":
      "Today, we're proud to connect thousands of patients with qualified doctors, provide secure storage for medical records, and facilitate medication delivery across the country.",

    "about.partners.title": "Our Partners",

    // Contact Page
    "contact.title": "Contact Us",
    "contact.phone.title": "Phone",
    "contact.phone.number": "+998 71 123 4567",
    "contact.phone.description": "Available 24/7 for urgent medical inquiries",

    "contact.email.title": "Email",
    "contact.email.address": "info@medconsult.uz",
    "contact.email.description": "We'll respond within 24 hours",

    "contact.office.title": "Office",
    "contact.office.address1": "123 Amir Temur Street",
    "contact.office.address2": "Tashkent, Uzbekistan",
    "contact.office.hours": "Open Monday-Friday, 9am-6pm",

    "contact.form.title": "Send Us a Message",
    "contact.form.tab.general": "General",
    "contact.form.tab.technical": "Technical",
    "contact.form.tab.partnership": "Partnership",

    "contact.form.first_name": "First name",
    "contact.form.last_name": "Last name",
    "contact.form.email": "Email",
    "contact.form.subject": "Subject",
    "contact.form.message": "Message",
    "contact.form.send": "Send Message",

    "contact.form.issue_type": "Issue Type",
    "contact.form.issue_description": "Describe the Issue",
    "contact.form.submit_technical": "Submit Technical Support Request",

    "contact.form.company_name": "Company Name",
    "contact.form.contact_person": "Contact Person",
    "contact.form.phone": "Phone",
    "contact.form.partnership_type": "Partnership Type",
    "contact.form.partnership_details": "Partnership Details",
    "contact.form.submit_partnership": "Submit Partnership Inquiry",

    "contact.faq.title": "Frequently Asked Questions",
    "contact.faq.q1": "How do I book an appointment with a doctor?",
    "contact.faq.a1":
      "You can book an appointment by searching for a doctor on our platform, viewing their profile, and selecting an available time slot. You'll need to create an account if you don't already have one.",

    "contact.faq.q2": "What types of consultations are available?",
    "contact.faq.a2":
      "We offer three types of consultations: video calls, chat consultations, and in-person visits. You can choose the option that works best for you when booking your appointment.",

    "contact.faq.q3": "How much does a consultation cost?",
    "contact.faq.a3":
      "Consultation fees vary depending on the doctor's specialty, experience, and the type of consultation. You can see the exact fee on each doctor's profile before booking.",

    "contact.faq.q4": "Is my medical data secure?",
    "contact.faq.a4":
      "Yes, we take data security very seriously. All your medical data is encrypted and stored securely. Only you and the healthcare providers you authorize can access your information.",

    "contact.faq.q5": "How do I get my prescribed medications?",
    "contact.faq.a5":
      "After your consultation, if the doctor prescribes medication, you can order it directly through our platform. We partner with pharmacies across Uzbekistan to deliver medications to your door.",

    "contact.faq.q6": "Can I use insurance with MedConsult?",
    "contact.faq.a6":
      "Yes, we work with several insurance providers in Uzbekistan. You can add your insurance information to your profile, and we'll automatically apply coverage to eligible consultations.",

    "contact.faq.q7": "How do I become a doctor on the platform?",
    "contact.faq.a7":
      "If you're a licensed medical professional, you can apply to join our platform by creating a doctor account and submitting your credentials for verification. Our team will review your application and contact you.",

    "contact.faq.q8": "What if I need technical support during a video consultation?",
    "contact.faq.a8":
      'We have a 24/7 technical support team available. If you experience any issues during a video consultation, you can use the "Get Help" button in the video interface or contact our support team directly.',

    "contact.emergency.title": "Need Urgent Medical Help?",
    "contact.emergency.description": "For medical emergencies, please call the emergency services directly:",
    "contact.emergency.number": "103",
    "contact.emergency.warning":
      "MedConsult is not an emergency service. If you're experiencing a medical emergency, please call 103 immediately or go to your nearest emergency room.",
  },
  uz: {
    // Common
    "app.name": "MedConsult O'zbekiston",
    "app.tagline": "Malakali tibbiy yordam qo'lingizda",

    // Navigation
    "nav.home": "Bosh sahifa",
    "nav.doctors": "Shifokorlar",
    "nav.how_it_works": "Qanday ishlaydi",
    "nav.about": "Biz haqimizda",
    "nav.contact": "Aloqa",
    "nav.login": "Kirish",
    "nav.signup": "Ro'yxatdan o'tish",

    // Home Page
    "home.hero.title": "Malakali tibbiy yordam qo'lingizda",
    "home.hero.description":
      "O'zbekistondagi tajribali shifokorlar bilan onlayn maslahatlashing, tibbiy ma'lumotlaringizni xavfsiz saqlang va dori-darmonlarni uyingizga yetkazib bering.",
    "home.hero.get_started": "Boshlash",
    "home.hero.find_doctor": "Shifokor topish",

    "home.features.title": "Asosiy xususiyatlar",
    "home.features.subtitle":
      "Platformamiz bemorlar va shifokorlar uchun keng qamrovli sog'liqni saqlash yechimlari taqdim etadi",

    "home.feature.consultations.title": "Onlayn maslahatlar",
    "home.feature.consultations.description":
      "Tezkor tibbiy maslahat olish uchun shifokorlar bilan chat yoki video qo'ng'iroqlar orqali bog'laning",

    "home.feature.data.title": "Xavfsiz tibbiy ma'lumotlar",
    "home.feature.data.description": "Tibbiy tarixingiz, test natijalaringiz va retseptlaringizni xavfsiz saqlang",

    "home.feature.medication.title": "Dori-darmon yetkazib berish",
    "home.feature.medication.description":
      "Belgilangan dori-darmonlarni onlayn buyurtma qiling va ularni eshigingizga yetkazib bering",

    "home.feature.ratings.title": "Shifokor reytinglari",
    "home.feature.ratings.description":
      "Tasdiqlangan bemor sharhlari va reytinglari asosida eng yaxshi shifokorlarni toping",

    "home.feature.ai.title": "AI diagnostikasi",
    "home.feature.ai.description": "Ilg'or AI texnologiyamiz yordamida dastlabki tashxis oling",

    "home.feature.availability.title": "24/7 mavjudlik",
    "home.feature.availability.description":
      "Ayniqsa, chekka hududlarda istalgan vaqtda, istalgan joyda tibbiy yordam oling",

    "home.how_it_works.title": "Qanday ishlaydi",
    "home.how_it_works.subtitle": "Kerakli tibbiy yordamni olish uchun oddiy qadamlar",

    "home.how_it_works.step1.title": "Hisob yarating",
    "home.how_it_works.step1.description":
      "Platformamiz xususiyatlariga kirish uchun bemor, shifokor yoki dorixona sifatida ro'yxatdan o'ting",

    "home.how_it_works.step2.title": "Shifokor toping",
    "home.how_it_works.step2.description":
      "Shifokorlarni mutaxassislik, reyting, tajriba yoki joylashuv bo'yicha qidiring",

    "home.how_it_works.step3.title": "Maslahat oling",
    "home.how_it_works.step3.description":
      "Uchrashuv belgilang va chat yoki video qo'ng'iroq orqali tibbiy maslahat oling",

    "home.testimonials.title": "Foydalanuvchilarimiz nima deyishadi",
    "home.testimonials.subtitle": "Platformamizdan foydalanuvchi bemorlar va shifokorlardan eshiting",

    "home.cta.title": "O'zbekistonda sog'liqni saqlashni o'zgartirishga tayyormisiz?",
    "home.cta.subtitle": "Allaqachon platformamizdan foydalanayotgan minglab bemorlar va shifokorlarga qo'shiling",
    "home.cta.signup": "Hozir ro'yxatdan o'ting",
    "home.cta.learn_more": "Ko'proq ma'lumot",

    // About Page
    "about.title": "MedConsult O'zbekiston haqida",
    "about.description":
      "Biz texnologiya orqali bemorlarni malakali shifokorlar bilan bog'lash orqali O'zbekistonda sog'liqni saqlashni o'zgartirish missiyasidamiz.",
    "about.founded":
      "2023 yilda asos solingan MedConsult, ayniqsa, sifatli tibbiy yordam olish imkoniyati cheklangan chekka hududlarda bemorlar va tibbiyot xodimlari o'rtasidagi bo'shliqni to'ldirishga qaratilgan.",

    "about.mission.title": "Bizning missiyamiz",
    "about.mission.description":
      "Innovatsion texnologiya va fidoyi tibbiyot xodimlari tarmog'i orqali O'zbekiston fuqarolariga, ularning joylashuvidan qat'i nazar, qulay, arzon va yuqori sifatli tibbiy xizmatlarni taqdim etish.",

    "about.vision.title": "Bizning ko'rish",
    "about.vision.description":
      "Markaziy Osiyoda yetakchi teletibbiyot platformasiga aylanish, texnologiya yordamida tibbiy yordam ko'rsatishni inqilob qilish va millionlab odamlarning sog'lig'ini yaxshilash.",

    "about.why_choose.title": "Nima uchun MedConsult-ni tanlash kerak",

    "about.why_choose.doctors.title": "Malakali shifokorlar",
    "about.why_choose.doctors.description":
      "Platformamizdagi barcha shifokorlar tegishli malaka va tajribaga ega tasdiqlangan mutaxassislardir.",

    "about.why_choose.security.title": "Xavfsiz platforma",
    "about.why_choose.security.description":
      "Sizning tibbiy ma'lumotlaringiz eng yuqori xavfsizlik standartlari bilan shifrlangan va himoyalangan.",

    "about.why_choose.convenience.title": "Qulaylik",
    "about.why_choose.convenience.description":
      "Uyingizdan chiqmasdan, vaqt va sayohatni tejab, 24/7 tibbiy xizmatlarga kiring.",

    "about.team.title": "Bizning rahbarlik jamoamiz",

    "about.team.ceo.name": "Dr. Alisher Usmonov",
    "about.team.ceo.role": "Asoschisi va Bosh direktor",
    "about.team.ceo.bio": "20+ yillik tajribaga ega kardiolog va sog'liqni saqlash innovatsiyalariga ishtiyoqli.",

    "about.team.cto.name": "Nodira Karimova",
    "about.team.cto.role": "Texnologiya bo'yicha direktor",
    "about.team.cto.bio":
      "Markaziy Osiyoda sog'liqni saqlash platformalarini yaratish tajribasiga ega texnologiya yetakchisi.",

    "about.team.medical.name": "Dr. Rustam Azimov",
    "about.team.medical.role": "Tibbiy direktor",
    "about.team.medical.bio": "Teletibbiyotni joriy etish va tibbiy sifatni ta'minlash bo'yicha mutaxassis.",

    "about.story.title": "Bizning hikoyamiz",
    "about.story.p1":
      "MedConsult oddiy kuzatishdan kelib chiqdi: O'zbekistondagi ko'p odamlar, ayniqsa chekka hududlarda, sifatli tibbiy yordam olishda qiynalishadi. Asoschimiz, Dr. Alisher Usmonov, Toshkentda kardiolog bo'lib ishlayotganida buni o'z tajribasida ko'rdi.",
    "about.story.p2":
      "Qisqa maslahat uchun soatlab sayohat qilgan bemorlarni ko'rgandan so'ng, u bemorlarni shifokorlar bilan masofadan turib bog'laydigan, vaqtni tejaydigan va tibbiy yordamni yanada qulayroq qiladigan platformani tasavvur qildi.",
    "about.story.p3":
      "2023 yilda fidoyi tibbiyot xodimlari va texnologiya mutaxassislari jamoasi bilan MedConsult O'zbekistonda tibbiy yordam ko'rsatishni inqilob qilish maqsadida ishga tushirildi.",
    "about.story.p4":
      "Bugun biz minglab bemorlarni malakali shifokorlar bilan bog'lash, tibbiy yozuvlarni xavfsiz saqlash va butun mamlakat bo'ylab dori-darmonlarni yetkazib berishdan faxrlanamiz.",

    "about.partners.title": "Bizning hamkorlarimiz",

    // Contact Page
    "contact.title": "Biz bilan bog'laning",
    "contact.phone.title": "Telefon",
    "contact.phone.number": "+998 71 123 4567",
    "contact.phone.description": "Shoshilinch tibbiy so'rovlar uchun 24/7 mavjud",

    "contact.email.title": "Elektron pochta",
    "contact.email.address": "info@medconsult.uz",
    "contact.email.description": "24 soat ichida javob beramiz",

    "contact.office.title": "Ofis",
    "contact.office.address1": "Amir Temur ko'chasi, 123",
    "contact.office.address2": "Toshkent, O'zbekiston",
    "contact.office.hours": "Dushanba-Juma, 9:00-18:00 ochiq",

    "contact.form.title": "Bizga xabar yuboring",
    "contact.form.tab.general": "Umumiy",
    "contact.form.tab.technical": "Texnik",
    "contact.form.tab.partnership": "Hamkorlik",

    "contact.form.first_name": "Ism",
    "contact.form.last_name": "Familiya",
    "contact.form.email": "Elektron pochta",
    "contact.form.subject": "Mavzu",
    "contact.form.message": "Xabar",
    "contact.form.send": "Xabar yuborish",

    "contact.form.issue_type": "Muammo turi",
    "contact.form.issue_description": "Muammoni tasvirlang",
    "contact.form.submit_technical": "Texnik yordam so'rovini yuborish",

    "contact.form.company_name": "Kompaniya nomi",
    "contact.form.contact_person": "Aloqa shaxsi",
    "contact.form.phone": "Telefon",
    "contact.form.partnership_type": "Hamkorlik turi",
    "contact.form.partnership_details": "Hamkorlik tafsilotlari",
    "contact.form.submit_partnership": "Hamkorlik so'rovini yuborish",

    "contact.faq.title": "Tez-tez so'raladigan savollar",
    "contact.faq.q1": "Shifokor bilan qanday uchrashuv belgilayman?",
    "contact.faq.a1":
      "Platformamizda shifokorni qidirib, uning profilini ko'rib chiqib va mavjud vaqt oralig'ini tanlab, uchrashuv belgilashingiz mumkin. Agar hisobingiz bo'lmasa, ro'yxatdan o'tishingiz kerak bo'ladi.",

    "contact.faq.q2": "Qanday turdagi maslahatlar mavjud?",
    "contact.faq.a2":
      "Biz uch turdagi maslahatlarni taklif qilamiz: video qo'ng'iroqlar, chat orqali maslahatlar va shaxsan tashrif buyurish. Uchrashuv belgilashda o'zingizga eng mos variantni tanlashingiz mumkin.",

    "contact.faq.q3": "Maslahat qancha turadi?",
    "contact.faq.a3":
      "Maslahat narxlari shifokorning mutaxassisligi, tajribasi va maslahat turiga qarab farq qiladi. Uchrashuv belgilashdan oldin har bir shifokor profilida aniq narxni ko'rishingiz mumkin.",

    "contact.faq.q4": "Mening tibbiy ma'lumotlarim xavfsizmi?",
    "contact.faq.a4":
      "Ha, biz ma'lumotlar xavfsizligiga juda jiddiy qaraymiz. Barcha tibbiy ma'lumotlaringiz shifrlangan va xavfsiz saqlanadi. Faqat siz va siz vakolat bergan tibbiyot xodimlari ma'lumotlaringizga kira oladi.",

    "contact.faq.q5": "Belgilangan dori-darmonlarni qanday olaman?",
    "contact.faq.a5":
      "Maslahatdan so'ng, agar shifokor dori-darmon belgilasa, uni to'g'ridan-to'g'ri platformamiz orqali buyurtma qilishingiz mumkin. Biz O'zbekiston bo'ylab dorixonalar bilan hamkorlik qilamiz va dori-darmonlarni eshigingizga yetkazib beramiz.",

    "contact.faq.q6": "MedConsult bilan sug'urtadan foydalana olamanmi?",
    "contact.faq.a6":
      "Ha, biz O'zbekistondagi bir nechta sug'urta provayderlari bilan hamkorlik qilamiz. Siz o'z profilingizga sug'urta ma'lumotlaringizni qo'shishingiz mumkin va biz avtomatik ravishda tegishli maslahatlarga qamrovni qo'llaymiz.",

    "contact.faq.q7": "Platformada qanday shifokor bo'lishim mumkin?",
    "contact.faq.a7":
      "Agar siz litsenziyalangan tibbiyot xodimi bo'lsangiz, shifokor hisobini yaratib va malakangizni tekshirish uchun hujjatlaringizni taqdim etib, platformamizga qo'shilish uchun ariza berishingiz mumkin. Jamoamiz arizangizni ko'rib chiqadi va siz bilan bog'lanadi.",

    "contact.faq.q8": "Video maslahat paytida texnik yordam kerak bo'lsa nima qilaman?",
    "contact.faq.a8":
      "Bizda 24/7 texnik yordam jamoasi mavjud. Agar video maslahat paytida biron bir muammoga duch kelsangiz, video interfeysidagi \"Yordam olish\" tugmasidan foydalanishingiz yoki to'g'ridan-to'g'ri yordam jamoamiz bilan bog'lanishingiz mumkin.",

    "contact.emergency.title": "Shoshilinch tibbiy yordam kerakmi?",
    "contact.emergency.description":
      "Tibbiy favqulodda holatlar uchun, iltimos, to'g'ridan-to'g'ri tez yordam xizmatiga qo'ng'iroq qiling:",
    "contact.emergency.number": "103",
    "contact.emergency.warning":
      "MedConsult favqulodda xizmat emas. Agar siz tibbiy favqulodda holatni boshdan kechirayotgan bo'lsangiz, iltimos, darhol 103 raqamiga qo'ng'iroq qiling yoki eng yaqin tez yordam bo'limiga boring.",
  },
  ru: {
    // Common
    "app.name": "MedConsult Узбекистан",
    "app.tagline": "Квалифицированная медицинская помощь на кончиках пальцев",

    // Navigation
    "nav.home": "Главная",
    "nav.doctors": "Врачи",
    "nav.how_it_works": "Как это работает",
    "nav.about": "О нас",
    "nav.contact": "Контакты",
    "nav.login": "Вход",
    "nav.signup": "Регистрация",

    // Home Page
    "home.hero.title": "Квалифицированная медицинская помощь на кончиках пальцев",
    "home.hero.description":
      "Связывайтесь с опытными врачами в Узбекистане для онлайн-консультаций, храните свои медицинские данные в безопасности и получайте лекарства с доставкой на дом.",
    "home.hero.get_started": "Начать",
    "home.hero.find_doctor": "Найти врача",

    "home.features.title": "Ключевые особенности",
    "home.features.subtitle": "Наша платформа предоставляет комплексные решения здравоохранения для пациентов и врачей",

    "home.feature.consultations.title": "Онлайн-консультации",
    "home.feature.consultations.description":
      "Связывайтесь с врачами через чат или видеозвонки для получения немедленной медицинской консультации",

    "home.feature.data.title": "Безопасные медицинские данные",
    "home.feature.data.description": "Храните свою медицинскую историю, результаты анализов и рецепты в безопасности",

    "home.feature.medication.title": "Доставка лекарств",
    "home.feature.medication.description": "Заказывайте прописанные лекарства онлайн и получайте их с доставкой на дом",

    "home.feature.ratings.title": "Рейтинги врачей",
    "home.feature.ratings.description": "Находите лучших врачей на основе проверенных отзывов и рейтингов пациентов",

    "home.feature.ai.title": "ИИ-диагностика",
    "home.feature.ai.description":
      "Получите предварительный диагноз с помощью нашей передовой технологии искусственного интеллекта",

    "home.feature.availability.title": "Доступность 24/7",
    "home.feature.availability.description":
      "Получайте медицинскую помощь в любое время, в любом месте, особенно в отдаленных районах",

    "home.how_it_works.title": "Как это работает",
    "home.how_it_works.subtitle": "Простые шаги для получения необходимой медицинской помощи",

    "home.how_it_works.step1.title": "Создайте аккаунт",
    "home.how_it_works.step1.description":
      "Зарегистрируйтесь как пациент, врач или аптека для доступа к функциям нашей платформы",

    "home.how_it_works.step2.title": "Найдите врача",
    "home.how_it_works.step2.description": "Ищите врачей по специальности, рейтингу, опыту или местоположению",

    "home.how_it_works.step3.title": "Получите консультацию",
    "home.how_it_works.step3.description":
      "Запишитесь на прием и получите медицинскую консультацию через чат или видеозвонок",

    "home.testimonials.title": "Что говорят наши пользователи",
    "home.testimonials.subtitle": "Услышьте от пациентов и врачей, которые используют нашу платформу",

    "home.cta.title": "Готовы трансформировать здравоохранение в Узбекистане?",
    "home.cta.subtitle": "Присоединяйтесь к тысячам пациентов и врачей, уже использующих нашу платформу",
    "home.cta.signup": "Зарегистрироваться сейчас",
    "home.cta.learn_more": "Узнать больше",

    // About Page
    "about.title": "О MedConsult Узбекистан",
    "about.description":
      "Мы стремимся трансформировать здравоохранение в Узбекистане, соединяя пациентов с квалифицированными врачами через технологии.",
    "about.founded":
      "Основанный в 2023 году, MedConsult стремится преодолеть разрыв между пациентами и медицинскими работниками, особенно в отдаленных районах, где доступ к качественной медицинской помощи ограничен.",

    "about.mission.title": "Наша миссия",
    "about.mission.description":
      "Предоставлять доступные, недорогие и высококачественные медицинские услуги всем гражданам Узбекистана, независимо от их местоположения, через инновационные технологии и сеть преданных своему делу медицинских работников.",

    "about.vision.title": "Наше видение",
    "about.vision.description":
      "Стать ведущей телемедицинской платформой в Центральной Азии, революционизируя оказание медицинской помощи и улучшая здоровье миллионов людей через технологически обеспеченную помощь.",

    "about.why_choose.title": "Почему выбирают MedConsult",

    "about.why_choose.doctors.title": "Квалифицированные врачи",
    "about.why_choose.doctors.description":
      "Все врачи на нашей платформе - проверенные профессионалы с соответствующими квалификациями и опытом.",

    "about.why_choose.security.title": "Безопасная платформа",
    "about.why_choose.security.description":
      "Ваши медицинские данные зашифрованы и защищены по самым высоким стандартам безопасности.",

    "about.why_choose.convenience.title": "Удобство",
    "about.why_choose.convenience.description":
      "Получайте доступ к медицинским услугам 24/7 из комфорта вашего дома, экономя время и избегая поездок.",

    "about.team.title": "Наша команда руководителей",

    "about.team.ceo.name": "Др. Алишер Усманов",
    "about.team.ceo.role": "Основатель и генеральный директор",
    "about.team.ceo.bio": "Кардиолог с более чем 20-летним опытом и страстью к инновациям в здравоохранении.",

    "about.team.cto.name": "Нодира Каримова",
    "about.team.cto.role": "Технический директор",
    "about.team.cto.bio": "Технологический лидер с опытом создания платформ здравоохранения по всей Центральной Азии.",

    "about.team.medical.name": "Др. Рустам Азимов",
    "about.team.medical.role": "Медицинский директор",
    "about.team.medical.bio": "Специалист по внедрению телемедицины и обеспечению качества медицинских услуг.",

    "about.story.title": "Наша история",
    "about.story.p1":
      "MedConsult родился из простого наблюдения: многие люди в Узбекистане, особенно в отдаленных районах, испытывают трудности с доступом к качественной медицинской помощи. Наш основатель, Др. Алишер Усманов, испытал это на собственном опыте, работая кардиологом в Ташкенте.",
    "about.story.p2":
      "После того, как он увидел пациентов, которые путешествовали часами только для короткой консультации, он представил платформу, которая могла бы соединять пациентов с врачами удаленно, экономя время и делая медицинскую помощь более доступной.",
    "about.story.p3":
      "В 2023 году, с командой преданных своему делу медицинских работников и технологических экспертов, MedConsult был запущен с целью революционизировать оказание медицинской помощи в Узбекистане.",
    "about.story.p4":
      "Сегодня мы гордимся тем, что соединяем тысячи пациентов с квалифицированными врачами, обеспечиваем безопасное хранение медицинских записей и облегчаем доставку лекарств по всей стране.",

    "about.partners.title": "Наши партнеры",

    // Contact Page
    "contact.title": "Свяжитесь с нами",
    "contact.phone.title": "Телефон",
    "contact.phone.number": "+998 71 123 4567",
    "contact.phone.description": "Доступен 24/7 для срочных медицинских запросов",

    "contact.email.title": "Электронная почта",
    "contact.email.address": "info@medconsult.uz",
    "contact.email.description": "Мы ответим в течение 24 часов",

    "contact.office.title": "Офис",
    "contact.office.address1": "Улица Амира Темура, 123",
    "contact.office.address2": "Ташкент, Узбекистан",
    "contact.office.hours": "Открыто с понедельника по пятницу, с 9:00 до 18:00",

    "contact.form.title": "Отправьте нам сообщение",
    "contact.form.tab.general": "Общие вопросы",
    "contact.form.tab.technical": "Технические вопросы",
    "contact.form.tab.partnership": "Партнерство",

    "contact.form.first_name": "Имя",
    "contact.form.last_name": "Фамилия",
    "contact.form.email": "Электронная почта",
    "contact.form.subject": "Тема",
    "contact.form.message": "Сообщение",
    "contact.form.send": "Отправить сообщение",

    "contact.form.issue_type": "Тип проблемы",
    "contact.form.issue_description": "Опишите проблему",
    "contact.form.submit_technical": "Отправить запрос технической поддержки",

    "contact.form.company_name": "Название компании",
    "contact.form.contact_person": "Контактное лицо",
    "contact.form.phone": "Телефон",
    "contact.form.partnership_type": "Тип партнерства",
    "contact.form.partnership_details": "Детали партнерства",
    "contact.form.submit_partnership": "Отправить запрос о партнерстве",

    "contact.faq.title": "Часто задаваемые вопросы",
    "contact.faq.q1": "Как записаться на прием к врачу?",
    "contact.faq.a1":
      "Вы можете записаться на прием, найдя врача на нашей платформе, просмотрев его профиль и выбрав доступное время. Вам нужно будет создать аккаунт, если у вас его еще нет.",

    "contact.faq.q2": "Какие типы консультаций доступны?",
    "contact.faq.a2":
      "Мы предлагаем три типа консультаций: видеозвонки, консультации в чате и личные визиты. Вы можете выбрать вариант, который лучше всего подходит для вас при записи на прием.",

    "contact.faq.q3": "Сколько стоит консультация?",
    "contact.faq.a3":
      "Стоимость консультации варьируется в зависимости от специальности врача, опыта и типа консультации. Вы можете увидеть точную стоимость на профиле каждого врача перед записью.",

    "contact.faq.q4": "Безопасны ли мои медицинские данные?",
    "contact.faq.a4":
      "Да, мы очень серьезно относимся к безопасности данных. Все ваши медицинские данные зашифрованы и хранятся в безопасности. Только вы и медицинские работники, которых вы авторизуете, могут получить доступ к вашей информации.",

    "contact.faq.q5": "Как я получу прописанные лекарства?",
    "contact.faq.a5":
      "После консультации, если врач прописывает лекарства, вы можете заказать их непосредственно через нашу платформу. Мы сотрудничаем с аптеками по всему Узбекистану для доставки лекарств на дом.",

    "contact.faq.q6": "Могу ли я использовать страховку с MedConsult?",
    "contact.faq.a6":
      "Да, мы работаем с несколькими страховыми провайдерами в Узбекистане. Вы можете добавить информацию о своей страховке в свой профиль, и мы автоматически применим покрытие к подходящим консультациям.",

    "contact.faq.q7": "Как стать врачом на платформе?",
    "contact.faq.a7":
      "Если вы лицензированный медицинский работник, вы можете подать заявку на присоединение к нашей платформе, создав аккаунт врача и предоставив свои учетные данные для проверки. Наша команда рассмотрит вашу заявку и свяжется с вами.",

    "contact.faq.q8": "Что делать, если мне нужна техническая поддержка во время видеоконсультации?",
    "contact.faq.a8":
      'У нас есть команда технической поддержки, доступная 24/7. Если вы испытываете какие-либо проблемы во время видеоконсультации, вы можете использовать кнопку "Получить помощь" в видеоинтерфейсе или связаться с нашей командой поддержки напрямую.',

    "contact.emergency.title": "Нужна срочная медицинская помощь?",
    "contact.emergency.description":
      "Для медицинских экстренных случаев, пожалуйста, звоните в службу экстренной помощи напрямую:",
    "contact.emergency.number": "103",
    "contact.emergency.warning":
      "MedConsult не является службой экстренной помощи. Если у вас медицинская экстренная ситуация, пожалуйста, немедленно звоните по номеру 103 или обратитесь в ближайшее отделение неотложной помощи.",
  },
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en")

  // Load language preference from localStorage on client side
  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage && ["en", "uz", "ru"].includes(savedLanguage)) {
      setLanguage(savedLanguage)
    }
  }, [])

  // Save language preference to localStorage when it changes
  useEffect(() => {
    localStorage.setItem("language", language)
  }, [language])

  // Translation function
  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations["en"]] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

// Custom hook to use translations
export const useTranslations = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useTranslations must be used within a LanguageProvider")
  }
  return context
}

