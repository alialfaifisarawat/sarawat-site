/*
  شرائح العرض بالترتيب. لإضافة شريحة جديدة أضف كائنًا في المكان المناسب.

  type: cover | close
  id: اسم قصير يظهر في رابط الشريحة (#cover).
  client.logo و agency.logo اختياريان: إن لم يوجد الشعار يظهر الاسم نصًا.
*/
window.DECK = {
  title: 'إطلاق هوية الهيئة السعودية للمهندسين',
  kind: 'عرض فني',
  client: { name: 'الهيئة السعودية للمهندسين', logo: 'img/sce-white.png' },
  agency: { name: 'هوية' },

  slides: [
    { type: 'cover', id: 'cover' },
    { type: 'close', id: 'thanks', title: 'شكرًا لكم', email: 'hello@sarawatfilms.com' }
  ]
};
