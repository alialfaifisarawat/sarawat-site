/*
  شرائح العرض بالترتيب. لإضافة شريحة جديدة أضف كائنًا في المكان المناسب.

  type: cover | text | image | close
  id: اسم قصير يظهر في رابط الشريحة (#cover).
*/
window.DECK = {
  title: 'عشر سنين، ريادة وتمكين',
  kind: 'عرض فني',
  client: 'سايت',
  agency: { name: 'Akwan', logo: 'img/akwan-white.png' },

  slides: [
    { type: 'cover', id: 'cover' },
    { type: 'close', id: 'thanks', title: 'شكرًا لكم', email: 'hello@sarawatfilms.com' }
  ]
};
