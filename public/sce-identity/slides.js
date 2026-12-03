/*
  شرائح العرض بالترتيب. لإضافة شريحة جديدة أضف كائنًا في المكان المناسب.
  القالب مأخوذ من عرض سايت (/akwan-site/)، ويدعم كل أنواع شرائحه.

  type: cover | text | script | reveal | direction | motion | series | people | frames | still | statement | close
  text: فقرات (body) مع سطر بارز اختياري (quote).
  script: أسطر النص (lines) مع سطر ختامي بارز (end).
  direction: المربعات (tiles) تقبل لونًا بالكود مثل '#55319e'، والعناصر (elements) اختيارية.
  reveal: صورة بملء الشاشة تبدأ معتمة وتضيء عند الوصول إليها، مع نص قبل الإضاءة (before) ونص بعدها (after).
  still: لقطة من الفيلم بملء الشريحة، ويظهر رقمها ضمن مجموعتها تلقائيًا.
  id: اسم قصير يظهر في رابط الشريحة (#cover).
  tiles: emblem يأخذ صورة مختلفة عن رمز الهيئة عبر src.
  client.emblem: رمز الهيئة وحده، ويظهر أعلى الشرائح وفي لوحة التوجه الفني. client.logo يظهر في الغلاف.
*/
window.DECK = {
  title: 'الهندسة رؤية، وخطة، ومسؤولية',
  kind: 'عرض فني',
  client: { name: 'الهيئة السعودية للمهندسين', logo: 'img/sce-white.png', emblem: 'img/sce-emblem.png' },
  agency: { name: 'هوية', logo: 'img/hawiya.png' },
  director: { name: 'علي الفيفي Ali Alfaifi', logo: 'img/ali-alfaifi-white.png' },

  slides: [
    { type: 'cover', id: 'cover' },

    { type: 'text', id: 'intro', label: 'مقدمة',
      body: [
        'يحتفي هذا الفيلم بالقطاع الهندسي، ويسلّط الضوء على ما يصنعه المهندسون كل يوم دون أن يُرى. من خلال هذا الفيلم تنطلق الهوية الجديدة للهيئة السعودية للمهندسين، ليكون تعريفًا بها وتحية لمن تمثّلهم'
      ] },

    { type: 'text', id: 'idea', label: 'الفكرة',
      body: [
        'نمرّ كل يوم على جسور ونضيء مصابيح ونفتح شاشات ونسكن مدنًا، ولا نسأل كيف حدث كل ذلك. نرى الجمال والراحة والسرعة، ولا نرى ما صنعها: حسابات دقيقة، وقرارات صحيحة، وإنسانٌ تحمّل المسؤولية قبل أن يبدأ أي شيء.'
      ],
      quote: 'الهندسة هي القوة الخفية التي تجعل كل ما حولنا يعمل وكل ما نسكن جميل.' },

    { type: 'script', id: 'script', label: 'النص',
      lines: [
        'لا نراها، لكنها خلف كل ما نراه',
        'هي الضوء.. هي الطاقة',
        'هي الجسر الذي نعبره كل يوم',
        'هي التحفة.. هي البرج',
        'هي التقنية.. هي الآلة',
        'هي الثقافة.. هي المدينة'
      ],
      end: 'الهندسة رؤية، وخطة، ومسؤولية' },

    {
      type: 'direction',
      id: 'direction',
      label: 'التوجه الفني',
      intro: 'يتناغم التوجه الفني مع هوية الهيئة السعودية للمهندسين الجديدة، ومن خلاله نبني مشاهد الفيلم.',
      tiles: [
        { kind: 'image', src: 'img/dir-character.webp', alt: 'مهندس سعودي بثوب أبيض وخوذة يمشي في ممر خرساني تحت ضوء ضبابي', frame: 'dark' },
        { kind: 'image', src: 'img/dir-drawing.webp', alt: 'رسم هندسي بالقلم لجسر معلّق على ورق أبيض', frame: 'bright', wide: true },
        { kind: 'image', src: 'img/dir-wireframe.webp', alt: 'جسر بخطوط هيكلية بيضاء يخرج من الضباب', frame: 'dark', wide: true },
        { kind: 'emblem', src: 'img/dir-shape.png', alt: 'شكل من عناصر هوية الهيئة: مثلثات ومربع وقوس بالبنفسجي والتركوازي' },
        { kind: 'swatch', color: '#00cbc0' },
        { kind: 'swatch', color: '#3a3a3a' },
        { kind: 'swatch', color: '#8b49f5' },
        { kind: 'swatch', color: '#55319e' }
      ],
      elements: []
    },

    {
      type: 'motion',
      id: 'motion',
      label: 'الحركة',
      text: '',
      video: { src: 'media/motion-sample.mp4', poster: 'media/motion-sample-poster.webp', label: 'عينة تحريك: مخططات هندسية، ثم جسر بخطوط هيكلية يخرج من الضباب، وتنتهي بتشكّل شعار الهيئة' }
    },

    { type: 'close', id: 'thanks', title: 'شكرًا لكم', email: 'hello@sarawatfilms.com' }
  ]
};
