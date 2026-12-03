/*
  شرائح العرض بالترتيب. لإضافة شريحة جديدة أضف كائنًا في المكان المناسب.

  type: cover | close
  id: اسم قصير يظهر في رابط الشريحة (#cover).
  agency.logo اختياري: إن لم يوجد يظهر اسم الوكالة نصًا.
*/
window.DECK = {
  title: 'إطلاق هوية الهيئة السعودية للمهندسين',
  kind: 'عرض فني',
  client: 'الهيئة السعودية للمهندسين',
  agency: { name: 'هوية' },

  slides: [
    { type: 'cover', id: 'cover' },
    { type: 'close', id: 'thanks', title: 'شكرًا لكم', email: 'hello@sarawatfilms.com' }
  ]
};
