/*
  شرائح العرض بالترتيب. لإضافة شريحة جديدة أضف كائنًا في المكان المناسب.
  القالب مأخوذ من عرض سايت (/akwan-site/)، ويدعم كل أنواع شرائحه.

  type: cover | text | script | reveal | direction | motion | series | people | frames | still | statement | close
  text: فقرات (body) مع سطر بارز اختياري (quote).
  script: أسطر النص (lines) مع سطر ختامي بارز (end).
  direction: المربعات (tiles) تقبل لونًا بالكود مثل '#55319e'، والعناصر (elements) اختيارية.
  reveal: image.light: true للصور الفاتحة، فيتحول النص إلى الأسود مع إضاءة الصورة بدل تظليلها.
  reveal: صورة بملء الشاشة تبدأ معتمة وتضيء عند الوصول إليها، مع نص قبل الإضاءة (before) ونص بعدها (after).
  still: لقطة من الفيلم بملء الشريحة، ويظهر رقمها ضمن مجموعتها تلقائيًا.
  id: اسم قصير يظهر في رابط الشريحة (#cover).
  tiles: emblem يأخذ صورة مختلفة عن رمز الهيئة عبر src.
  client.emblem: رمز الهيئة وحده، ويظهر أعلى الشرائح وفي لوحة التوجه الفني. client.logo يظهر في الغلاف.
*/
window.DECK = {
  title: 'لا نراها، لكنها خلف كل ما نراه',
  kind: 'عرض فني',
  client: { name: 'الهيئة السعودية للمهندسين', logo: 'img/sce-white.png', emblem: 'img/sce-emblem.png' },
  agency: { name: 'هوية', logo: 'img/hawiya.png' },
  director: { name: 'علي الفيفي Ali Alfaifi', logo: 'img/ali-alfaifi-white.png' },

  slides: [
    { type: 'cover', id: 'cover' },

    {
      type: 'reveal',
      id: 'intro',
      label: 'مقدمة',
      image: { src: 'img/intro-bridge.webp', alt: 'جسر معلّق بخطوط هيكلية بيضاء فوق الضباب ليلًا، وتظهر فيه قطعة باللون التركوازي', pos: '50% 50%' },
      before: 'يحتفي هذا الفيلم بالقطاع الهندسي، ويسلّط الضوء على ما يصنعه المهندسون كل يوم دون أن يُرى.',
      after: 'من خلال هذا الفيلم تنطلق الهوية الجديدة للهيئة السعودية للمهندسين، ليكون تعريفًا بها وتحية لمن تمثّلهم'
    },

    {
      type: 'reveal',
      id: 'idea',
      label: 'الفكرة',
      image: { src: 'img/idea-bridge.webp', alt: 'جسر معلّق يعبر فوق بحر من السحاب الأبيض', pos: '50% 50%', light: true },
      before: 'نمرّ كل يوم على جسور ونضيء مصابيح ونفتح شاشات ونسكن مدنًا، ولا نسأل كيف حدث كل ذلك. نرى الجمال والراحة والسرعة، ولا نرى ما صنعها: حسابات دقيقة، وقرارات صحيحة، وإنسانٌ تحمّل المسؤولية قبل أن يبدأ أي شيء.',
      after: 'الهندسة هي القوة الخفية التي تجعل كل ما حولنا يعمل وكل ما نسكن جميل.'
    },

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
      elements: [
        { swatch: '#00cbc0', title: 'ألوان الهوية', text: 'تظهر ألوان الهيئة في جزء واحد من المشهد: قطعة في جسر، أو لوح في واجهة برج، أو باب في بناء تراثي. يبقى ما حولها بالأبيض والأسود، فيصبح اللون علامة على يد المهندس. وحيثما يظهر، يظهر أثر الهندسة.' },
        { swatch: 'black', title: 'الأبيض والأسود', text: 'مشاهد أحادية اللون بين الخرسانة والضباب والسحاب، هادئة ومهيبة، تمنح ألوان الهوية حضورها، وتعبّر عن الدقة والصلابة.' },
        { swatch: 'square', title: 'الأشكال الهندسية', text: 'مستوحاة من شعار الهيئة: المثلث والمربع والقوس. تتجمع داخل الإطار لتبني المشهد كما يُبنى المشروع، قطعة بعد قطعة، وتنقلنا بين المشاهد بإيقاع منظم حتى تستقر في شعار الهيئة.' }
      ]
    },

    {
      type: 'motion',
      id: 'motion',
      label: 'الحركة',
      text: '',
      video: { src: 'media/motion-sample.mp4', poster: 'media/motion-sample-poster.webp', label: 'عينة تحريك: مخططات هندسية، ثم جسر بخطوط هيكلية يخرج من الضباب، وتنتهي بتشكّل شعار الهيئة' }
    },

    {
      type: 'still',
      id: 'frame-01',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-01.webp', alt: 'امرأة بعباءة تقف بين أعمدة شاهقة تطل على البحر عند الغسق، وانعكاسها على الماء' }
    },
    {
      type: 'still',
      id: 'frame-02',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-02.webp', alt: 'مهندس سعودي بثوب وخوذة يمشي في ممر خرساني تحت ضوء ضبابي' }
    },
    {
      type: 'still',
      id: 'frame-04',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-04.webp', alt: 'مدينة ليلًا من الأعلى بشوارع مضيئة متقاطعة كشبكة منتظمة' }
    },
    {
      type: 'still',
      id: 'frame-05',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-05.webp', alt: 'أسلاك كهرباء تتقاطع فوق السحاب ويسري فيها ضوء' }
    },
    {
      type: 'still',
      id: 'frame-06',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-06.webp', alt: 'برجا كهرباء فوق السحاب يمتد بينهما سلك مضيء' }
    },
    {
      type: 'still',
      id: 'frame-07',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-07.webp', alt: 'جسر بخطوط هيكلية بيضاء في الضباب وعليه شكل من الهوية باللون التركوازي' }
    },
    {
      type: 'still',
      id: 'frame-08',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-08.webp', alt: 'جسر معلّق يعبر فوق بحر من السحاب' }
    },
    {
      type: 'still',
      id: 'frame-09',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-09.webp', alt: 'مهندسان أمام مبنيين معماريين: هرم أسود ومبنى ترابي على درج' }
    },
    {
      type: 'still',
      id: 'frame-10',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-10.webp', alt: 'برج بواجهة هندسية مرسومة بخطوط بيضاء وتظهر فيه قطعة تركوازية' }
    },
    {
      type: 'still',
      id: 'frame-11',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-11.webp', alt: 'قمة برج تخرج من السحاب ويلمع عليها الضوء' }
    },
    {
      type: 'still',
      id: 'frame-12',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-12.webp', alt: 'أربع لقطات متجاورة لمحركات توربينية وزخرفة دائرية بخطوط بيضاء' }
    },
    {
      type: 'still',
      id: 'frame-13',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-13.webp', alt: 'أربع لقطات متجاورة: مروحة محرك، طبق استقبال، توربين رياح، وقمر صناعي' }
    },
    {
      type: 'still',
      id: 'frame-14',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-14.webp', alt: 'ذراع آلية صناعية في ضوء جانبي وسط الضباب' }
    },
    {
      type: 'still',
      id: 'frame-15',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-15.webp', alt: 'مهندسة ترسم على طاولة في ورشة واسعة يتحرك حولها مهندسون' }
    },
    {
      type: 'still',
      id: 'frame-16',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-16.webp', alt: 'امرأة بعباءة بنفسجية تحمل جهازًا لوحيًا أمام مبنى من الطوب' }
    },
    {
      type: 'still',
      id: 'frame-17',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-17.webp', alt: 'أربع واجهات معمارية سعودية تراثية مرسومة بخطوط بيضاء مع تفاصيل تركوازية' }
    },
    {
      type: 'still',
      id: 'frame-18',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-18.webp', alt: 'أربع لقطات علوية لقطار وطرق ودوار ومدرج طائرات بخطوط بيانات' }
    },
    {
      type: 'still',
      id: 'frame-19',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-19.webp', alt: 'قطار مترو يمر على جسر أمام محطة وأبراج مدينة ليلًا في الضباب' }
    },
    {
      type: 'still',
      id: 'frame-21',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-21.webp', alt: 'أربع لقطات لأشكال هندسية خرسانية: مثلثات ومعين وهرم مقلوب' }
    },
    {
      type: 'still',
      id: 'frame-22',
      label: 'أمثلة من الفيلم',
      image: { src: 'frames/frame-22.webp', alt: 'شعار الهيئة السعودية للمهندسين بالأبيض على خلفية سوداء' }
    },

    { type: 'close', id: 'thanks', title: 'شكرًا لكم', email: 'hello@sarawatfilms.com' }
  ]
};
