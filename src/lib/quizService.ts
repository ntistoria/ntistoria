import { supabase } from './supabase';
import { QuizItem, QuizQuestionItem, QuizAnswerItem, QuizAttempt, QuizLeaderboardItem, QuizResultFeedback } from '../types';
import {
  REMOVED_BUILT_IN_QUIZ_IDS,
  REMOVED_BUILT_IN_QUIZ_TITLES,
  BARBARIAN_KINGDOMS_QUIZ,
  BARBARIAN_KINGDOMS_QUESTIONS,
  BARBARIAN_KINGDOMS_QUIZ_ID,
  FRANKISH_KINGDOM_QUIZ,
  FRANKISH_KINGDOM_QUESTIONS,
  FRANKISH_KINGDOM_QUIZ_ID,
  CHARLEMAGNE_EMPIRE_QUIZ,
  CHARLEMAGNE_EMPIRE_QUESTIONS,
  CHARLEMAGNE_EMPIRE_QUIZ_ID,
  ROME_IRAN_KARTLI_QUIZ,
  ROME_IRAN_KARTLI_QUESTIONS,
  ROME_IRAN_KARTLI_QUIZ_ID,
  VAKHTANG_GORGASALI_QUIZ,
  VAKHTANG_GORGASALI_QUESTIONS,
  VAKHTANG_GORGASALI_QUIZ_ID,
  JUSTINIAN_BYZANTIUM_QUIZ,
  JUSTINIAN_BYZANTIUM_QUESTIONS,
  JUSTINIAN_BYZANTIUM_QUIZ_ID,
  SASSANID_IRAN_QUIZ,
  SASSANID_IRAN_QUESTIONS,
  SASSANID_IRAN_QUIZ_ID,
  KARTLI_EGRISI_VI_QUIZ,
  KARTLI_EGRISI_VI_QUESTIONS,
  KARTLI_EGRISI_VI_QUIZ_ID,
  HERACLIUS_BYZANTIUM_QUIZ,
  HERACLIUS_BYZANTIUM_QUESTIONS,
  HERACLIUS_BYZANTIUM_QUIZ_ID,
  ISLAM_ARAB_EXPANSION_QUIZ,
  ISLAM_ARAB_EXPANSION_QUESTIONS,
  ISLAM_ARAB_EXPANSION_QUIZ_ID,
  ARAB_CALIPHATE_CIVILIZATION_QUIZ,
  ARAB_CALIPHATE_CIVILIZATION_QUESTIONS,
  ARAB_CALIPHATE_CIVILIZATION_QUIZ_ID,
  ARAB_RULE_GEORGIA_QUIZ,
  ARAB_RULE_GEORGIA_QUESTIONS,
  ARAB_RULE_GEORGIA_QUIZ_ID,
  ISAURIAN_ICONOCLASM_QUIZ,
  ISAURIAN_ICONOCLASM_QUESTIONS,
  ISAURIAN_ICONOCLASM_QUIZ_ID,
  HOLY_ROMAN_EMPIRE_OTTO_QUIZ,
  HOLY_ROMAN_EMPIRE_OTTO_QUESTIONS,
  HOLY_ROMAN_EMPIRE_OTTO_QUIZ_ID,
  NORMANS_EXPEDITIONS_QUIZ,
  NORMANS_EXPEDITIONS_QUESTIONS,
  NORMANS_EXPEDITIONS_QUIZ_ID,
  ROME_CONSTANTINOPLE_SCHISM_QUIZ,
  ROME_CONSTANTINOPLE_SCHISM_QUESTIONS,
  ROME_CONSTANTINOPLE_SCHISM_QUIZ_ID,
  GEORGIAN_KINGDOMS_VIII_X_QUIZ,
  GEORGIAN_KINGDOMS_VIII_X_QUESTIONS,
  GEORGIAN_KINGDOMS_VIII_X_QUIZ_ID,
  BYZANTIUM_X_XI_QUIZ,
  BYZANTIUM_X_XI_QUESTIONS,
  BYZANTIUM_X_XI_QUIZ_ID,
  UNITED_GEORGIA_XI_QUIZ,
  UNITED_GEORGIA_XI_QUESTIONS,
  UNITED_GEORGIA_XI_QUIZ_ID,
  SELJUK_EMPIRE_QUIZ,
  SELJUK_EMPIRE_QUESTIONS,
  SELJUK_EMPIRE_QUIZ_ID,
  SELJUK_INVASIONS_GEORGIA_QUIZ,
  SELJUK_INVASIONS_GEORGIA_QUESTIONS,
  SELJUK_INVASIONS_GEORGIA_QUIZ_ID,
  OLYMPIAD_BUILT_IN_QUIZZES
} from '../data/olympiadQuizzes';

export const FALLBACK_QUIZZES: QuizItem[] = [
  SELJUK_INVASIONS_GEORGIA_QUIZ,
  SELJUK_EMPIRE_QUIZ,
  UNITED_GEORGIA_XI_QUIZ,
  BYZANTIUM_X_XI_QUIZ,
  GEORGIAN_KINGDOMS_VIII_X_QUIZ,
  ROME_CONSTANTINOPLE_SCHISM_QUIZ,
  NORMANS_EXPEDITIONS_QUIZ,
  HOLY_ROMAN_EMPIRE_OTTO_QUIZ,
  ISAURIAN_ICONOCLASM_QUIZ,
  ARAB_RULE_GEORGIA_QUIZ,
  ARAB_CALIPHATE_CIVILIZATION_QUIZ,
  ISLAM_ARAB_EXPANSION_QUIZ,
  HERACLIUS_BYZANTIUM_QUIZ,
  KARTLI_EGRISI_VI_QUIZ,
  SASSANID_IRAN_QUIZ,
  JUSTINIAN_BYZANTIUM_QUIZ,
  VAKHTANG_GORGASALI_QUIZ,
  ROME_IRAN_KARTLI_QUIZ,
  CHARLEMAGNE_EMPIRE_QUIZ,
  FRANKISH_KINGDOM_QUIZ,
  BARBARIAN_KINGDOMS_QUIZ,
  {
    id: 'quiz-diauehi-kolkha',
    title: 'დიაოხი და კოლხა',
    description: 'ბრინჯაოს ხანის კოლაფსი, მუშქები, ხალიბები, დიაოხის სამეფო და კოლხას გაერთიანება',
    status: 'published',
    is_active: true,
    question_count: 20
  }
];

export const FALLBACK_QUESTIONS: Record<string, QuizQuestionItem[]> = {
  [SELJUK_INVASIONS_GEORGIA_QUIZ_ID]: SELJUK_INVASIONS_GEORGIA_QUESTIONS,
  [SELJUK_EMPIRE_QUIZ_ID]: SELJUK_EMPIRE_QUESTIONS,
  [UNITED_GEORGIA_XI_QUIZ_ID]: UNITED_GEORGIA_XI_QUESTIONS,
  [BYZANTIUM_X_XI_QUIZ_ID]: BYZANTIUM_X_XI_QUESTIONS,
  [GEORGIAN_KINGDOMS_VIII_X_QUIZ_ID]: GEORGIAN_KINGDOMS_VIII_X_QUESTIONS,
  [ROME_CONSTANTINOPLE_SCHISM_QUIZ_ID]: ROME_CONSTANTINOPLE_SCHISM_QUESTIONS,
  [NORMANS_EXPEDITIONS_QUIZ_ID]: NORMANS_EXPEDITIONS_QUESTIONS,
  [HOLY_ROMAN_EMPIRE_OTTO_QUIZ_ID]: HOLY_ROMAN_EMPIRE_OTTO_QUESTIONS,
  [ISAURIAN_ICONOCLASM_QUIZ_ID]: ISAURIAN_ICONOCLASM_QUESTIONS,
  [ARAB_RULE_GEORGIA_QUIZ_ID]: ARAB_RULE_GEORGIA_QUESTIONS,
  [ARAB_CALIPHATE_CIVILIZATION_QUIZ_ID]: ARAB_CALIPHATE_CIVILIZATION_QUESTIONS,
  [ISLAM_ARAB_EXPANSION_QUIZ_ID]: ISLAM_ARAB_EXPANSION_QUESTIONS,
  [HERACLIUS_BYZANTIUM_QUIZ_ID]: HERACLIUS_BYZANTIUM_QUESTIONS,
  [KARTLI_EGRISI_VI_QUIZ_ID]: KARTLI_EGRISI_VI_QUESTIONS,
  [SASSANID_IRAN_QUIZ_ID]: SASSANID_IRAN_QUESTIONS,
  [JUSTINIAN_BYZANTIUM_QUIZ_ID]: JUSTINIAN_BYZANTIUM_QUESTIONS,
  [VAKHTANG_GORGASALI_QUIZ_ID]: VAKHTANG_GORGASALI_QUESTIONS,
  [ROME_IRAN_KARTLI_QUIZ_ID]: ROME_IRAN_KARTLI_QUESTIONS,
  [CHARLEMAGNE_EMPIRE_QUIZ_ID]: CHARLEMAGNE_EMPIRE_QUESTIONS,
  [FRANKISH_KINGDOM_QUIZ_ID]: FRANKISH_KINGDOM_QUESTIONS,
  [BARBARIAN_KINGDOMS_QUIZ_ID]: BARBARIAN_KINGDOMS_QUESTIONS,
  'quiz-diauehi-kolkha': [
    {
      id: 'q-dk-1',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '1. რომელ საუკუნეში დაიწყო „ბრინჯაოს ხანის კოლაფსი“, რამაც გამოიწვია მოსახლეობის უკონტროლო მიგრაცია და ხეთების იმპერიის განადგურება?',
      question_order: 1,
      answers: [
        { id: 'a1-1', answer_text: 'ძვ.წ. XIII-XII საუკუნეებში', is_correct: true, answer_order: 1 },
        { id: 'a1-2', answer_text: 'ძვ.წ. XV საუკუნეში', is_correct: false, answer_order: 2 },
        { id: 'a1-3', answer_text: 'ძვ.წ. IX საუკუნეში', is_correct: false, answer_order: 3 },
        { id: 'a1-4', answer_text: 'ძვ.წ. VI საუკუნეში', is_correct: false, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-2',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '2. ბრონჯაოს ხანის კოლაფსის შემდეგ (დაახლ. ძვ.წ. 1200 წ.), რომელი ჯგუფი მოგვევლინა მესხური ქართველური ტომების პირდაპირ წინაპრებად?',
      question_order: 2,
      answers: [
        { id: 'a2-1', answer_text: 'ხალიბები', is_correct: false, answer_order: 1 },
        { id: 'a2-2', answer_text: 'ქაშქები', is_correct: false, answer_order: 2 },
        { id: 'a2-3', answer_text: 'მუშქები', is_correct: true, answer_order: 3 },
        { id: 'a2-4', answer_text: 'კიმერიელები', is_correct: false, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-3',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '3. ხეთური წყაროების თანახმად, ქაშქების ტომებს შორის რომელი ბელადი მართავდა ხალხს მეფესავით ერთპიროვნულად, განსხვავებით ქაშქასთვის ჩვეული მმართველობისგან?',
      question_order: 3,
      answers: [
        { id: 'a3-1', answer_text: 'სიენი', is_correct: false, answer_order: 1 },
        { id: 'a3-2', answer_text: 'უტუპურსი', is_correct: false, answer_order: 2 },
        { id: 'a3-3', answer_text: 'ასია', is_correct: false, answer_order: 3 },
        { id: 'a3-4', answer_text: 'ფიხუნია', is_correct: true, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-4',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '4. რა იყო სამხრეთ საქართველოში მდებარე მეგალითური „ციკლოპური“ ნაგებობების (მაგალითად, აბულის ციხის) მთავარი თავდაცვითი დანიშნულება?',
      question_order: 4,
      answers: [
        { id: 'a4-1', answer_text: 'ბერძენი კოლონისტების საზღვაო თავდასხმებისგან დაცვა', is_correct: false, answer_order: 1 },
        { id: 'a4-2', answer_text: 'ასურეთისა და ურარტუს იმპერიების პერმანენტული შემოსევებისგან თავდაცვა', is_correct: true, answer_order: 2 },
        { id: 'a4-3', answer_text: 'კიმერიელების მომთაბარე რეიდებისგან თავდაცვა', is_correct: false, answer_order: 3 },
        { id: 'a4-4', answer_text: 'შიდატომობრივი სამოქალაქო დაპირისპირებების აღკვეთა', is_correct: false, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-5',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '5. შავი ზღვის სამხრეთ-დასავლეთ მთიანეთში მცხოვრები რომელი ქართველური ტომი ითვლებოდა რკინის წარმოების ტექნოლოგიისა და დამუშავების უბადლო ოსტატად?',
      question_order: 5,
      answers: [
        { id: 'a5-1', answer_text: 'ქაშქები', is_correct: false, answer_order: 1 },
        { id: 'a5-2', answer_text: 'მუშქები', is_correct: false, answer_order: 2 },
        { id: 'a5-3', answer_text: 'ხალიბები', is_correct: true, answer_order: 3 },
        { id: 'a5-4', answer_text: 'კიმერიელები', is_correct: false, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-6',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '6. ერზრუმთან ახლოს აღმოჩენილი იაზილითაშის წარწერა რომელი ისტორიული მოვლენის შესახებ იძლევა უმნიშვნელოვანეს ცნობებს?',
      question_order: 6,
      answers: [
        { id: 'a6-1', answer_text: 'კოლხას განადგურება სკვითების შემოსევის შედეგად', is_correct: false, answer_order: 1 },
        { id: 'a6-2', answer_text: 'ხეთების იმპერიის საბოლოო დაცემა', is_correct: false, answer_order: 2 },
        { id: 'a6-3', answer_text: 'ტიგლათფალასარ I-ის ლაშქრობა ნაირის ქვეყნებში', is_correct: false, answer_order: 3 },
        { id: 'a6-4', answer_text: 'ურარტუს მეფე მენუას მიერ დიაოხის დაპყრობა და მეფე უტუპურსის დამორჩილება', is_correct: true, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-7',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '7. რომელი ქალაქი წარმოადგენდა დიაოხის სამეფო ქალაქს, რომელსაც ისტორიკოსები სასირ-თორთუმთან აიგივებენ?',
      question_order: 7,
      answers: [
        { id: 'a7-1', answer_text: 'ზუა (ზუანი)', is_correct: false, answer_order: 1 },
        { id: 'a7-2', answer_text: 'ილდამუშა', is_correct: false, answer_order: 2 },
        { id: 'a7-3', answer_text: 'უთუხა', is_correct: false, answer_order: 3 },
        { id: 'a7-4', answer_text: 'შაშილუ', is_correct: true, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-8',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '8. ძვ.წ. 1112 წელს ასურეთის მეფე ტიგლათფალასარ I-ის წინააღმდეგ ბრძოლაში დიაენის მეფე სიენს ნაირის ქვეყნების რამდენი მეფის ეტლები და ჯარი ეხმარებოდა?',
      question_order: 8,
      answers: [
        { id: 'a8-1', answer_text: '23 მეფის', is_correct: true, answer_order: 1 },
        { id: 'a8-2', answer_text: '12 მეფის', is_correct: false, answer_order: 2 },
        { id: 'a8-3', answer_text: '41 მეფის', is_correct: false, answer_order: 3 },
        { id: 'a8-4', answer_text: '60 მეფის', is_correct: false, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-9',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '9. ძვ.წ. IX საუკუნეში (დაახლოებით ძვ.წ. 845 წელს) დიაენის რომელმა მეფემ გადაუხადა ხარკი ასურეთის მეფე სალმანასარ III-ს, რის შემდეგაც სალმანასარმა თავისი გამოსახულება ამ მეფის ქალაქის ცენტრში დადგა?',
      question_order: 9,
      answers: [
        { id: 'a9-1', answer_text: 'სიენმა', is_correct: false, answer_order: 1 },
        { id: 'a9-2', answer_text: 'აიეტმა', is_correct: false, answer_order: 2 },
        { id: 'a9-3', answer_text: 'უტუპურსმა', is_correct: false, answer_order: 3 },
        { id: 'a9-4', answer_text: 'ასიამ', is_correct: true, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-10',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '10. ურარტუს მეფე მენუას იაზილითაშის წარწერის თანახმად, დიაოხის რომელმა მეფემ ცნო ურარტუს უზენაესობა და ჩაუვარდა ფეხებში მენუას ხარკის გადახდის პირობით?',
      question_order: 10,
      answers: [
        { id: 'a10-1', answer_text: 'უტუპურსმა (უტუფურში)', is_correct: true, answer_order: 1 },
        { id: 'a10-2', answer_text: 'სიენმა', is_correct: false, answer_order: 2 },
        { id: 'a10-3', answer_text: 'ფიხუნიამ', is_correct: false, answer_order: 3 },
        { id: 'a10-4', answer_text: 'სარდური II-მ', is_correct: false, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-11',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '11. ძვ.წ. VIII საუკუნის შუა წლებში დიაოხის საბოლოო განადგურების შემდეგ, დიაოხის რომელ მხარეს დაუკავშირდა ისტორიული პროვინცია კლარჯეთის სახელწოდება?',
      question_order: 11,
      answers: [
        { id: 'a11-1', answer_text: 'ზაბახას', is_correct: false, answer_order: 1 },
        { id: 'a11-2', answer_text: 'ვიტერუხს', is_correct: false, answer_order: 2 },
        { id: 'a11-3', answer_text: 'ქათარზას', is_correct: true, answer_order: 3 },
        { id: 'a11-4', answer_text: 'შაშილუს', is_correct: false, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-12',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '12. რა საბოლოო ბედი ეწია დიაოხის სამეფოს ძვ.წ. VIII საუკუნის შუა წლებში?',
      question_order: 12,
      answers: [
        { id: 'a12-1', answer_text: 'იგი ასურეთმა დაიპყრო და თავის პროვინციად აქცია', is_correct: false, answer_order: 1 },
        { id: 'a12-2', answer_text: 'იგი გაინაწილეს და შეიერთეს მეზობელმა სახელმწიფომ — ურარტუმ და კოლხამ', is_correct: true, answer_order: 2 },
        { id: 'a12-3', answer_text: 'იგი სკვითების შემოსევამ სრულიად აღგავა პირისაგან მიწისა', is_correct: false, answer_order: 3 },
        { id: 'a12-4', answer_text: 'იგი ნებაყოფლობით შეერთდა ხეთების სამეფოს', is_correct: false, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-13',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '13. ძვ.წ. XI საუკუნის ასურულ ტექსტებში კოლხეთის ტერიტორიის აღსანიშნავად რომელი ტოპონიმი მოიხსენიება პირველად?',
      question_order: 13,
      answers: [
        { id: 'a13-1', answer_text: 'კილხა', is_correct: true, answer_order: 1 },
        { id: 'a13-2', answer_text: 'კუტაია', is_correct: false, answer_order: 2 },
        { id: 'a13-3', answer_text: 'კოლხიდა', is_correct: false, answer_order: 3 },
        { id: 'a13-4', answer_text: 'კულხა', is_correct: false, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-14',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '14. ძვ.წ. IX-VIII საუკუნეების კოლხას სამეფოში, განვითარებული სახელმწიფოებრივი სტრუქტურის დასატურად, ვინ მართავდა ქვეყნის პროვინციებს?',
      question_order: 14,
      answers: [
        { id: 'a14-1', answer_text: 'უხუცესთა საბჭო', is_correct: false, answer_order: 1 },
        { id: 'a14-2', answer_text: 'მეფისნაცვლები', is_correct: true, answer_order: 2 },
        { id: 'a14-3', answer_text: 'ქურუმები', is_correct: false, answer_order: 3 },
        { id: 'a14-4', answer_text: 'სახალხო კრება', is_correct: false, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-15',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '15. კოლხას (კულხას) რომელი სამეფო ქალაქი დაიპყრო და გადაწვა ურარტუს მეფე სარდური II-მ ძვ.წ. VIII საუკუნის 40-იან წლებში?',
      question_order: 15,
      answers: [
        { id: 'a15-1', answer_text: 'ზუა', is_correct: false, answer_order: 1 },
        { id: 'a15-2', answer_text: 'შაშილუ', is_correct: false, answer_order: 2 },
        { id: 'a15-3', answer_text: 'ილდამუშა', is_correct: true, answer_order: 3 },
        { id: 'a15-4', answer_text: 'არტანუჯი', is_correct: false, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-16',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '16. დიაოხის რომელ მეფეს დააკისრა ურარტუს მეფე არგიშთი I-მა ყოველწლიური უზარმაზარი ხარკი (41 მინა ოქრო, 37 მინა ვერცხლი, 10,000 მინა სპილენძი)?',
      question_order: 16,
      answers: [
        { id: 'a16-1', answer_text: 'სიენს', is_correct: false, answer_order: 1 },
        { id: 'a16-2', answer_text: 'ფიხუნიას', is_correct: false, answer_order: 2 },
        { id: 'a16-3', answer_text: 'ასიას', is_correct: false, answer_order: 3 },
        { id: 'a16-4', answer_text: 'უტუპურსს', is_correct: true, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-17',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '17. ურარტუსთან ომებით დასუსტებული კოლხეთის სამეფო ძვ.წ. VIII საუკუნის ბოლოსა და VII საუკუნის I ნახევარში ჩრდილოეთ კავკასიიდან შემოჭრილმა რომელმა მომთაბარე ტომებმა დაარბიეს და გაანადგურეს საბოლოოდ?',
      question_order: 17,
      answers: [
        { id: 'a17-1', answer_text: 'ხეთებმა და ასურელებმა', is_correct: false, answer_order: 1 },
        { id: 'a17-2', answer_text: 'კიმერიელებმა და სკვითებმა', is_correct: true, answer_order: 2 },
        { id: 'a17-3', answer_text: 'მიდიელებმა და სპარსელებმა', is_correct: false, answer_order: 3 },
        { id: 'a17-4', answer_text: 'რომაელებმა და ბერძნებმა', is_correct: false, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-18',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '18. ურარტული კულტურული და ენობრივი მემკვიდრეობის მიხედვით, ქართულ სამეურნეო სიმღერებში („ოროველა“, „კალოსპირული“) შემორჩენილი ღვთაება „არალეს“ სახელთან დაკავშირებული ფრაზა „ივრი არალე“ ურარტული ენიდან თარგმანში ნიშნავს:',
      question_order: 18,
      answers: [
        { id: 'a18-1', answer_text: '„მეუფეო არალე“', is_correct: true, answer_order: 1 },
        { id: 'a18-2', answer_text: '„დიდო არალე“', is_correct: false, answer_order: 2 },
        { id: 'a18-3', answer_text: '„ძლიერო არალე“', is_correct: false, answer_order: 3 },
        { id: 'a18-4', answer_text: '„მშვენიერო არალე“', is_correct: false, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-19',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '19. რა არის ქართული სიტყვის — „ყირამალა“ (მიწაზე გორაობა/ყირამალა) ეტიმოლოგიური წარმოშობა?',
      question_order: 19,
      answers: [
        { id: 'a19-1', answer_text: 'ასურული სიტყვა „ქირუ“ (ბაღი)', is_correct: false, answer_order: 1 },
        { id: 'a19-2', answer_text: 'ურარტული სიტყვა „ყირა“, რაც ნიშნავს „მიწას“ / „მიწისპირს“', is_correct: true, answer_order: 2 },
        { id: 'a19-3', answer_text: 'ხეთური სიტყვა „ყირას“ (ქვა)', is_correct: false, answer_order: 3 },
        { id: 'a19-4', answer_text: 'ბერძნული სიტყვა „ქირონ“ (ხელი)', is_correct: false, answer_order: 4 }
      ]
    },
    {
      id: 'q-dk-20',
      quiz_id: 'quiz-diauehi-kolkha',
      question_text: '20. რატომ ჰქონდა ძვ.წ. 1200 წლის „ბრინჯაოს ხანის კოლაფსს“ შედარებით ნაკლებად დამაანგრეველი გავლენა სამხრეთ კავკასიასა და ქართველურ ტომებზე, ანატოლიასა და ხმელთაშუაზღვისპირეთთან შედარებით?',
      question_order: 20,
      answers: [
        { id: 'a20-1', answer_text: 'კავკასიელებს უკვე ჰქონდათ ცეცხლსასროლი იარაღი', is_correct: false, answer_order: 1 },
        { id: 'a20-2', answer_text: 'ასურეთმა სამხედრო დახმარება გაუწია დიაოხს', is_correct: false, answer_order: 2 },
        { id: 'a20-3', answer_text: 'ხეთების იმპერიამ დაიცვა კავკასია', is_correct: false, answer_order: 3 },
        { id: 'a20-4', answer_text: 'რეგიონი გეოგრაფიულად უფრო იზოლირებული იყო „ზღვის ხალხების“ უშუალო შემოსევებისგან', is_correct: true, answer_order: 4 }
      ]
    }
  ]
};

// =========================================================
// DYNAMIC HISTORY FEEDBACK COMMENTS (REQUIREMENT 4)
// =========================================================
export function getQuizResultFeedback(percentage: number): QuizResultFeedback {
  if (percentage >= 90) {
    return {
      tier: 'herodotus',
      badge: '👑 ჰეროდოტე',
      title: 'ძალიან მაღალი შედეგი!',
      comment: '„შენ ჰეროდოტე ხარ! ეს თემა შესანიშნავად იცი.“',
      minPercentage: 90,
      maxPercentage: 100
    };
  } else if (percentage >= 70) {
    return {
      tier: 'high',
      badge: '📜 ისტორიკოსი',
      title: 'მაღალი შედეგი!',
      comment: '„შენ ძალიან კარგად ფლობ ამ საკითხს! ისტორია ნამდვილად შენი ძლიერი მხარეა.“',
      minPercentage: 70,
      maxPercentage: 89
    };
  } else if (percentage >= 40) {
    return {
      tier: 'medium',
      badge: '🛡️ მკვლევარი',
      title: 'საშუალო შედეგი',
      comment: '„კარგი შედეგია, მაგრამ ჯერ კიდევ არის საკითხები, რომელთა გამეორებაც ღირს.“',
      minPercentage: 40,
      maxPercentage: 69
    };
  } else {
    return {
      tier: 'low',
      badge: '⚔️ მოგზაური',
      title: 'დაბალი შედეგი',
      comment: '„ეს ქვიზი კიდევ ერთხელ სცადე და ნახავ, რამდენად სწრაფად გააუმჯობესებ შედეგს.“',
      minPercentage: 0,
      maxPercentage: 39
    };
  }
}

// =========================================================
// STORAGE IMAGE HELPER
// =========================================================
export function getQuizImageUrl(path: string | null | undefined, bucket: 'quiz-covers' | 'quiz-question-images'): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data?.publicUrl || path;
}

// Upload file to Supabase Storage with file type check
export async function uploadQuizImage(file: File, bucket: 'quiz-covers' | 'quiz-question-images'): Promise<string> {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (!validTypes.includes(file.type.toLowerCase())) {
    throw new Error('დაშვეულია მხოლოდ JPG, PNG და WEBP ფორმატის სურათები');
  }

  const fileExt = file.name.split('.').pop();
  const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 9)}.${fileExt}`;

  const { data, error } = await supabase.storage.from(bucket).upload(fileName, file, {
    cacheControl: '3600',
    upsert: false
  });

  if (error) {
    console.error(`Error uploading image to ${bucket}:`, error);
    throw new Error(`სურათის ატვირთვა ვერ მოხერხდა: ${error.message}`);
  }

  return data.path;
}

// =========================================================
// I1 — PREFETCH CACHE
// In-memory cache of already-fetched quiz question payloads.
// QuizzesView fires prefetchQuizQuestions() for the top N quizzes right after
// the list loads. When the user actually clicks a quiz, the data is returned
// instantly from cache with zero network latency.
// =========================================================

interface PrefetchEntry {
  data: { quiz: QuizItem; questions: QuizQuestionItem[] };
  fetchedAt: number; // ms timestamp
}

const prefetchCache = new Map<string, PrefetchEntry>();
const PREFETCH_TTL_MS = 10 * 60 * 1000; // 10 minutes

/** Background-prefetch quiz questions; silently ignored on error */
export async function prefetchQuizQuestions(quizId: string): Promise<void> {
  const existing = prefetchCache.get(quizId);
  if (existing && Date.now() - existing.fetchedAt < PREFETCH_TTL_MS) return; // already fresh

  try {
    const result = await fetchQuizQuestionsForPlay(quizId);
    if (result) {
      prefetchCache.set(quizId, { data: result, fetchedAt: Date.now() });
    }
  } catch {
    // Swallow — prefetch is best-effort
  }
}

/** Returns cached quiz data if it exists and is still fresh, otherwise null */
export function getFromPrefetchCache(quizId: string): { quiz: QuizItem; questions: QuizQuestionItem[] } | null {
  const entry = prefetchCache.get(quizId);
  if (!entry) return null;
  if (Date.now() - entry.fetchedAt > PREFETCH_TTL_MS) {
    prefetchCache.delete(quizId);
    return null;
  }
  return entry.data;
}

/** Invalidate a single quiz from the prefetch cache (e.g. after admin edit) */
export function invalidatePrefetchCache(quizId?: string) {
  if (quizId) {
    prefetchCache.delete(quizId);
  } else {
    prefetchCache.clear();
  }
}

// PUBLIC API METHODS
// =========================================================

// Helper: Fetch question counts for a list of quiz IDs in a single batch query
async function fetchQuestionCountsForQuizIds(quizIds: string[]): Promise<Record<string, number>> {
  if (quizIds.length === 0) return {};
  try {
    // Fetch all quiz_questions rows for the given quiz IDs at once (no per-quiz round-trips)
    const { data, error } = await supabase
      .from('quiz_questions')
      .select('quiz_id')
      .in('quiz_id', quizIds);

    if (error || !data) return {};

    // Count in-memory — O(n) single pass
    const countMap: Record<string, number> = {};
    for (const row of data) {
      countMap[row.quiz_id] = (countMap[row.quiz_id] || 0) + 1;
    }
    return countMap;
  } catch (e) {
    console.error('Error batch-fetching question counts:', e);
    return {};
  }
}

let olympiadSeedPromise: Promise<void> | null = null;

function hydrateQuestionsWithFallbackAnswers(
  quizId: string,
  questions: QuizQuestionItem[],
  stripCorrectFlag: boolean
): QuizQuestionItem[] {
  const fallbackList = FALLBACK_QUESTIONS[quizId];
  if (!fallbackList || fallbackList.length === 0) {
    return stripCorrectFlag
      ? questions.map(q => ({
        ...q,
        answers: (q.answers || []).map(a => ({ ...a, is_correct: undefined }))
      }))
      : questions;
  }

  const byId = new Map<string, QuizQuestionItem>();
  const byOrder = new Map<number, QuizQuestionItem>();
  for (const fq of fallbackList) {
    byId.set(fq.id, fq);
    byOrder.set(fq.question_order, fq);
  }

  return questions.map(q => {
    const existingAnswers = q.answers || [];
    if (existingAnswers.length >= 2) {
      return {
        ...q,
        answers: stripCorrectFlag
          ? existingAnswers.map(a => ({ ...a, is_correct: undefined }))
          : existingAnswers
      };
    }

    const fallbackQ = byId.get(q.id) || byOrder.get(q.question_order);
    const hydratedAnswers = (fallbackQ?.answers || []).map(a => ({
      ...a,
      question_id: q.id,
      is_correct: stripCorrectFlag ? undefined : a.is_correct
    }));

    return {
      ...q,
      answers: hydratedAnswers
    };
  });
}

function isRemovedBuiltInQuiz(quiz: { id?: string | null; title?: string | null }): boolean {
  if (quiz.id && REMOVED_BUILT_IN_QUIZ_IDS.includes(quiz.id)) return true;
  if (quiz.title && REMOVED_BUILT_IN_QUIZ_TITLES.includes(quiz.title.trim())) return true;
  return false;
}

/**
 * Automatically syncs built-in quizzes into Supabase `quizzes`, `quiz_questions`,
 * and `quiz_answers` tables (and deletes deprecated built-in quizzes) when an
 * admin session (`ntistoria@gmail.com`) is active.
 */
async function ensureOlympiadQuizSeededInDb(): Promise<void> {
  if (olympiadSeedPromise) return olympiadSeedPromise;

  olympiadSeedPromise = (async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const email = session?.user?.email?.toLowerCase().trim();
      if (email !== 'ntistoria@gmail.com') return;

      // 0. Delete deprecated Olympiad Level I/II/III quizzes from Supabase (cascades to questions, answers, attempts)
      if (REMOVED_BUILT_IN_QUIZ_IDS.length > 0) {
        await supabase
          .from('quizzes')
          .delete()
          .in('id', REMOVED_BUILT_IN_QUIZ_IDS);
      }
      if (REMOVED_BUILT_IN_QUIZ_TITLES.length > 0) {
        await supabase
          .from('quizzes')
          .delete()
          .in('title', REMOVED_BUILT_IN_QUIZ_TITLES);
      }

      for (const entry of OLYMPIAD_BUILT_IN_QUIZZES) {
        const quizObj = entry.quiz;
        const quizQuestions = entry.questions;

        // 1. Ensure Quiz row exists
        const { data: existingQuiz } = await supabase
          .from('quizzes')
          .select('id')
          .eq('id', quizObj.id)
          .maybeSingle();

        if (!existingQuiz) {
          const { error: qzErr } = await supabase.from('quizzes').insert({
            id: quizObj.id,
            title: quizObj.title,
            description: quizObj.description || null,
            status: 'published',
            is_active: true
          });
          if (qzErr) continue;
        }

        // 2. Ensure all Questions exist
        const { data: existingQuestions } = await supabase
          .from('quiz_questions')
          .select('id')
          .eq('quiz_id', quizObj.id);

        const existingQIds = new Set((existingQuestions || []).map(q => q.id));
        const missingQuestionRows = quizQuestions
          .filter(q => !existingQIds.has(q.id))
          .map(q => ({
            id: q.id,
            quiz_id: quizObj.id,
            question_text: q.question_text,
            image_path: q.image_path || null,
            question_order: q.question_order
          }));

        if (missingQuestionRows.length > 0) {
          await supabase.from('quiz_questions').insert(missingQuestionRows);
        }

        // 3. Ensure all Answers exist (use plain INSERT without upsert/select on is_correct)
        const allQuestionIds = quizQuestions.map(q => q.id);
        const { data: existingAnswers } = await supabase
          .from('quiz_answers')
          .select('id')
          .in('question_id', allQuestionIds);

        const existingAnsIds = new Set((existingAnswers || []).map(a => a.id));
        const missingAnswerRows = quizQuestions.flatMap(q =>
          (q.answers || [])
            .filter(a => !existingAnsIds.has(a.id))
            .map((a, idx) => ({
              id: a.id,
              question_id: q.id,
              answer_text: a.answer_text,
              is_correct: Boolean(a.is_correct),
              answer_order: a.answer_order || idx + 1
            }))
        );

        if (missingAnswerRows.length > 0) {
          await supabase.from('quiz_answers').insert(missingAnswerRows);
        }
      }
    } catch {
      // Best-effort background sync
    }
  })();

  return olympiadSeedPromise;
}

function mergeOlympiadQuizIntoList(dbQuizzes: QuizItem[]): QuizItem[] {
  const remainingDb = dbQuizzes.filter(q => !isRemovedBuiltInQuiz(q));
  const topList: QuizItem[] = [];

  for (const entry of OLYMPIAD_BUILT_IN_QUIZZES) {
    const builtInQuiz = entry.quiz;
    const builtInCount = entry.questions.length;
    const existingIdx = remainingDb.findIndex(
      q => q.id === builtInQuiz.id || q.title.trim() === builtInQuiz.title
    );

    if (existingIdx !== -1) {
      const existing = remainingDb[existingIdx];
      remainingDb.splice(existingIdx, 1);
      topList.push({
        ...existing,
        question_count: existing.question_count && existing.question_count > 0
          ? existing.question_count
          : builtInCount
      });
    } else {
      topList.push(builtInQuiz);
    }
  }

  return [...topList, ...remainingDb];
}

// Fetch all published quizzes
export async function fetchPublishedQuizzes(): Promise<QuizItem[]> {
  // Trigger background DB seed if admin is logged in
  void ensureOlympiadQuizSeededInDb();

  try {
    const { data: quizzes, error } = await supabase
      .from('quizzes')
      .select('id, title, description, cover_image_path, status, is_active, created_at')
      .eq('status', 'published')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error || !quizzes || quizzes.length === 0) {
      if (error) console.error('Error loading quizzes:', error);
      return OLYMPIAD_BUILT_IN_QUIZZES.map(e => e.quiz);
    }

    // P1 FIX: one batch request for all question counts instead of N separate requests
    const quizIds = quizzes.map(q => q.id);
    const countMap = await fetchQuestionCountsForQuizIds(quizIds);

    const mapped = quizzes.map(q => ({
      ...q,
      question_count: countMap[q.id] || 0
    }));

    return mergeOlympiadQuizIntoList(mapped);
  } catch (err) {
    console.error('Error fetching published quizzes:', err);
    return OLYMPIAD_BUILT_IN_QUIZZES.map(e => e.quiz);
  }
}

// Fetch questions for a specific quiz (without exposing is_correct to client)
export async function fetchQuizQuestionsForPlay(quizId: string): Promise<{ quiz: QuizItem; questions: QuizQuestionItem[] } | null> {
  if (REMOVED_BUILT_IN_QUIZ_IDS.includes(quizId)) {
    return null;
  }

  const builtInMatch = OLYMPIAD_BUILT_IN_QUIZZES.find(e => e.quiz.id === quizId);

  try {
    // P2 FIX: quiz info + questions + answers in TWO queries total (was N+2)
    // 1. Fetch Quiz Info
    const { data: quizData, error: quizError } = await supabase
      .from('quizzes')
      .select('*')
      .eq('id', quizId)
      .maybeSingle();

    if (quizError || !quizData) {
      if (builtInMatch) {
        return {
          quiz: builtInMatch.quiz,
          questions: builtInMatch.questions.map(q => ({
            ...q,
            answers: (q.answers || []).map(a => ({ ...a, is_correct: undefined }))
          }))
        };
      }
      return null;
    }

    // 2. Fetch Questions + nested Answers in one query (omitting is_correct for play security)
    const { data: questionsData, error: qError } = await supabase
      .from('quiz_questions')
      .select('id, quiz_id, question_text, image_path, question_order, quiz_answers(id, question_id, answer_text, answer_order)')
      .eq('quiz_id', quizId)
      .order('question_order', { ascending: true });

    const matchedByTitle = builtInMatch || OLYMPIAD_BUILT_IN_QUIZZES.find(e => e.quiz.title === quizData.title?.trim());

    if (qError || !questionsData || questionsData.length === 0) {
      if (matchedByTitle) {
        return {
          quiz: quizData,
          questions: matchedByTitle.questions.map(q => ({
            ...q,
            quiz_id: quizData.id,
            answers: (q.answers || []).map(a => ({ ...a, is_correct: undefined }))
          }))
        };
      }
      return { quiz: quizData, questions: [] };
    }

    const formattedQuestions: QuizQuestionItem[] = questionsData.map(q => {
      const rawAnswers: QuizAnswerItem[] = ((q as any).quiz_answers || []);
      // Sort answers by answer_order (nested results may not be sorted)
      const sortedAnswers = [...rawAnswers].sort((a, b) => (a.answer_order || 0) - (b.answer_order || 0));
      return {
        id: q.id,
        quiz_id: q.quiz_id,
        question_text: q.question_text,
        image_path: q.image_path,
        question_order: q.question_order,
        answers: sortedAnswers.map(a => ({ ...a, is_correct: undefined }))
      };
    });

    return {
      quiz: quizData,
      questions: hydrateQuestionsWithFallbackAnswers(quizId, formattedQuestions, true)
    };
  } catch (err) {
    console.error('Error fetching quiz for play:', err);
    return null;
  }
}

// Delete previous quiz attempts for a specific quiz and user/guest (DB + Local)
export async function resetQuizAttempt(
  quizId: string,
  userId: string | null,
  guestName: string | null
): Promise<boolean> {
  const cleanGuest = guestName ? guestName.trim() : null;
  removeLocalAttemptsForQuiz(quizId, userId, cleanGuest);

  try {
    let query = supabase.from('quiz_attempts').delete().eq('quiz_id', quizId);
    if (userId) {
      query = query.eq('user_id', userId);
    } else if (cleanGuest) {
      query = query.eq('guest_name', cleanGuest);
    } else {
      return true;
    }
    await query;
    return true;
  } catch (err) {
    console.error('Error resetting quiz attempt in DB:', err);
    return false;
  }
}

// Submit Quiz Attempt (Evaluates with authoritative answers & persists user_answers + tab_switches to DB)
export async function submitQuizAttempt(
  quizId: string,
  userId: string | null,
  guestName: string | null,
  userAnswers: { question_id: string; answer_id: string; answer_order?: number; answer_text?: string }[],
  tabSwitches: number = 0
): Promise<{
  attempt_id: string;
  correct_answers: number;
  total_questions: number;
  percentage: number;
  tab_switches?: number;
}> {
  const cleanGuest = guestName ? guestName.trim() : null;

  let total = 0;
  let correct = 0;
  let gradedViaQuestions = false;
  let enrichedUserAnswers = [...userAnswers];

  // 1. Primary grading via fetchQuizQuestionsWithAnswers (uses SECURITY DEFINER RPC + built-in fallback)
  try {
    const questionsWithAnswers = await fetchQuizQuestionsWithAnswers(quizId);
    if (questionsWithAnswers.length > 0) {
      gradedViaQuestions = true;
      total = questionsWithAnswers.length;

      const questionMap = new Map<string, QuizQuestionItem>();
      const correctAnswerIdByQuestion = new Map<string, string>();

      for (const q of questionsWithAnswers) {
        const qIdKey = String(q.id).trim();
        questionMap.set(qIdKey, q);
        const correctAns = (q.answers || []).find(a => Boolean(a.is_correct));
        if (correctAns) {
          correctAnswerIdByQuestion.set(qIdKey, String(correctAns.id).trim());
        }
      }

      enrichedUserAnswers = userAnswers.map(uAns => {
        const qIdKey = String(uAns.question_id).trim();
        const aIdKey = String(uAns.answer_id).trim();
        const qObj = questionMap.get(qIdKey);
        const matchedAns = (qObj?.answers || []).find(a => String(a.id).trim() === aIdKey);
        return {
          question_id: qIdKey,
          answer_id: aIdKey,
          ...(matchedAns?.answer_order !== undefined ? { answer_order: matchedAns.answer_order } : {}),
          ...(matchedAns?.answer_text ? { answer_text: matchedAns.answer_text } : {})
        };
      });

      const countedQuestions = new Set<string>();
      for (const uAns of enrichedUserAnswers) {
        const qIdKey = String(uAns.question_id).trim();
        if (countedQuestions.has(qIdKey)) continue;
        countedQuestions.add(qIdKey);

        const expectedAnsId = correctAnswerIdByQuestion.get(qIdKey);
        if (expectedAnsId && expectedAnsId === String(uAns.answer_id).trim()) {
          correct++;
        }
      }
    }
  } catch (err) {
    console.warn('Error fetching questions for grading, trying RPC fallback:', err);
  }

  // 2. Fallback to RPC if questions could not be loaded directly
  if (!gradedViaQuestions) {
    try {
      let { data, error } = await supabase.rpc('submit_quiz_attempt', {
        p_quiz_id: quizId,
        p_user_id: userId || null,
        p_guest_name: cleanGuest,
        p_user_answers: enrichedUserAnswers,
        p_tab_switches: tabSwitches
      });

      if (error) {
        await resetQuizAttempt(quizId, userId || null, cleanGuest);
        const fallbackRpc = await supabase.rpc('submit_quiz_attempt', {
          p_quiz_id: quizId,
          p_user_id: userId || null,
          p_guest_name: cleanGuest,
          p_user_answers: enrichedUserAnswers
        });
        data = fallbackRpc.data;
        error = fallbackRpc.error;
      }

      if (!error && data) {
        correct = Number(data.correct_answers) || 0;
        total = Number(data.total_questions) || enrichedUserAnswers.length || 1;
        gradedViaQuestions = true;
      }
    } catch (e) {
      console.warn('RPC submit fallback exception:', e);
    }
  }

  if (!gradedViaQuestions) {
    const { data: qData } = await supabase
      .from('quiz_questions')
      .select('id')
      .eq('quiz_id', quizId);
    total = qData?.length || enrichedUserAnswers.length || 1;
  }

  const percentage = Math.round((correct / (total || 1)) * 100);
  const newId = `att-${Date.now()}`;

  // 3. Persist attempt directly to public.quiz_attempts with user_answers and tab_switches
  // (Ensures user_answers is ALWAYS saved in Supabase even if the 4-param RPC omitted it)
  try {
    await resetQuizAttempt(quizId, userId || null, cleanGuest);
    const { data: inserted, error: insertError } = await supabase
      .from('quiz_attempts')
      .insert({
        quiz_id: quizId,
        user_id: userId || null,
        guest_name: cleanGuest,
        correct_answers: correct,
        total_questions: total,
        percentage: percentage,
        user_answers: enrichedUserAnswers,
        tab_switches: tabSwitches
      })
      .select('id')
      .single();

    if (insertError) {
      console.warn('Direct insert into quiz_attempts returned error:', insertError);
    }

    const finalId = inserted?.id || newId;
    saveLocalAttempt({
      id: finalId,
      quiz_id: quizId,
      user_id: userId,
      guest_name: cleanGuest || 'სტუმარი',
      correct_answers: correct,
      total_questions: total,
      percentage: percentage,
      created_at: new Date().toISOString(),
      user_answers: enrichedUserAnswers,
      tab_switches: tabSwitches
    });
    return {
      attempt_id: finalId,
      correct_answers: correct,
      total_questions: total,
      percentage: percentage,
      tab_switches: tabSwitches
    };
  } catch (e) {
    console.warn('Failed to insert attempt to Supabase, saving to localStorage:', e);
    saveLocalAttempt({
      id: newId,
      quiz_id: quizId,
      user_id: userId,
      guest_name: cleanGuest || 'სტუმარი',
      correct_answers: correct,
      total_questions: total,
      percentage: percentage,
      created_at: new Date().toISOString(),
      user_answers: enrichedUserAnswers,
      tab_switches: tabSwitches
    });
  }

  return {
    attempt_id: newId,
    correct_answers: correct,
    total_questions: total,
    percentage: percentage,
    tab_switches: tabSwitches
  };
}

// Local attempts helpers
// P13 FIX: normalize userId to null before truthy check to avoid empty-string edge case
export function removeLocalAttemptsForQuiz(quizId: string, userId?: string | null, guestName?: string | null) {
  try {
    const existing = getLocalAttempts();
    const safeUserId = userId || null;  // '' -> null so the truthy check below is reliable
    const cleanGuest = guestName ? guestName.trim().toLowerCase() : null;
    const updated = existing.filter(a => {
      if (a.quiz_id !== quizId) return true;
      if (safeUserId && a.user_id === safeUserId) return false;
      if (cleanGuest && a.guest_name && a.guest_name.trim().toLowerCase() === cleanGuest) return false;
      if (!safeUserId && !cleanGuest) return false;
      return true;
    });
    localStorage.setItem('nt_quiz_attempts', JSON.stringify(updated));
  } catch (e) {
    console.error('Error removing local attempts for quiz:', e);
  }
}

function saveLocalAttempt(attempt: QuizAttempt) {
  try {
    removeLocalAttemptsForQuiz(attempt.quiz_id, attempt.user_id, attempt.guest_name);
    const existing = getLocalAttempts();
    const updated = [attempt, ...existing];
    localStorage.setItem('nt_quiz_attempts', JSON.stringify(updated));
  } catch (e) {
    console.error('Error saving local quiz attempt:', e);
  }
}

export function getLocalAttempts(quizId?: string): QuizAttempt[] {
  try {
    const raw = localStorage.getItem('nt_quiz_attempts');
    if (!raw) return [];
    const parsed: QuizAttempt[] = JSON.parse(raw);
    if (quizId) {
      return parsed.filter(a => a.quiz_id === quizId);
    }
    return parsed;
  } catch (e) {
    return [];
  }
}

export function removeLocalAttempt(attemptId: string) {
  try {
    const existing = getLocalAttempts();
    const updated = existing.filter(a => a.id !== attemptId);
    localStorage.setItem('nt_quiz_attempts', JSON.stringify(updated));
  } catch (e) {
    console.error('Error removing local quiz attempt:', e);
  }
}

function hasValidUserAnswers(attempt: QuizAttempt | null | undefined): boolean {
  if (!attempt || !attempt.user_answers) return false;
  if (Array.isArray(attempt.user_answers)) return attempt.user_answers.length > 0;
  if (typeof attempt.user_answers === 'string') {
    try {
      const parsed = JSON.parse(attempt.user_answers);
      return Array.isArray(parsed) ? parsed.length > 0 : Object.keys(parsed || {}).length > 0;
    } catch {
      return false;
    }
  }
  if (typeof attempt.user_answers === 'object') {
    return Object.keys(attempt.user_answers).length > 0;
  }
  return false;
}

// Helper to deduplicate attempts keeping only the latest attempt per quiz.
// P12 FIX: Explicitly sort by created_at descending BEFORE deduplication so
// the “takes the first occurrence” logic always picks the most recent entry,
// regardless of how the caller has ordered the input array.
function getLatestAttemptsPerQuiz(attempts: QuizAttempt[]): QuizAttempt[] {
  const sorted = [...attempts].sort((a, b) => {
    const timeDiff = new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    if (Math.abs(timeDiff) > 1000) return timeDiff;
    return (b.correct_answers || 0) - (a.correct_answers || 0);
  });
  const map = new Map<string, QuizAttempt>();
  for (const a of sorted) {
    const existing = map.get(a.quiz_id);
    if (!existing) {
      map.set(a.quiz_id, a);
    } else if (existing.correct_answers === 0 && a.correct_answers > 0) {
      map.set(a.quiz_id, a);
    } else if (!hasValidUserAnswers(existing) && hasValidUserAnswers(a)) {
      map.set(a.quiz_id, {
        ...existing,
        user_answers: a.user_answers,
        tab_switches: existing.tab_switches ?? a.tab_switches
      });
    }
  }
  return Array.from(map.values());
}

// Fetch all attempts for a specific logged-in user or guest (stores only the latest result per quiz)
export async function fetchUserQuizAttempts(userId: string, guestName?: string): Promise<QuizAttempt[]> {
  try {
    const localAttempts = getLocalAttempts();
    const localById = new Map<string, QuizAttempt>();
    const localByQuizId = new Map<string, QuizAttempt>();
    for (const loc of localAttempts) {
      if (loc.id) localById.set(loc.id, loc);
      if (loc.quiz_id && (!localByQuizId.has(loc.quiz_id) || hasValidUserAnswers(loc))) {
        localByQuizId.set(loc.quiz_id, loc);
      }
    }

    let query = supabase
      .from('quiz_attempts')
      .select('id, quiz_id, user_id, guest_name, correct_answers, total_questions, percentage, created_at, user_answers, tab_switches')
      .order('created_at', { ascending: false });

    if (userId) {
      query = query.eq('user_id', userId);
    } else if (guestName) {
      query = query.eq('guest_name', guestName);
    } else {
      return getLatestAttemptsPerQuiz(localAttempts);
    }

    const { data: attempts, error } = await query;

    let dbAttempts: QuizAttempt[] = (attempts || []) as QuizAttempt[];

    if (error || dbAttempts.length === 0) {
      dbAttempts = localAttempts;
    } else {
      // Hydrate any DB attempt whose user_answers was dropped by the legacy 4-param RPC
      dbAttempts = dbAttempts.map(dbAtt => {
        if (hasValidUserAnswers(dbAtt)) return dbAtt;
        const localMatch = localById.get(dbAtt.id) || localByQuizId.get(dbAtt.quiz_id);
        if (localMatch && hasValidUserAnswers(localMatch)) {
          // Backfill DB row in background so user_answers is permanently stored in Supabase
          void (async () => {
            try {
              await supabase.from('quiz_attempts').delete().eq('id', dbAtt.id);
              await supabase.from('quiz_attempts').insert({
                id: dbAtt.id,
                quiz_id: dbAtt.quiz_id,
                user_id: dbAtt.user_id || null,
                guest_name: dbAtt.guest_name || null,
                correct_answers: dbAtt.correct_answers,
                total_questions: dbAtt.total_questions,
                percentage: dbAtt.percentage,
                created_at: dbAtt.created_at,
                user_answers: localMatch.user_answers,
                tab_switches: dbAtt.tab_switches ?? localMatch.tab_switches ?? 0
              });
            } catch {
              // Ignore background repair error
            }
          })();

          return {
            ...dbAtt,
            user_answers: localMatch.user_answers,
            tab_switches: dbAtt.tab_switches ?? localMatch.tab_switches ?? 0
          };
        }
        return dbAtt;
      });

      // Also include any local attempts for quizzes not yet present in dbAttempts
      const dbQuizIds = new Set(dbAttempts.map(a => a.quiz_id));
      for (const loc of localAttempts) {
        if (!dbQuizIds.has(loc.quiz_id)) {
          const matchesUser = (userId && loc.user_id === userId) ||
            (guestName && loc.guest_name && loc.guest_name.trim().toLowerCase() === guestName.trim().toLowerCase());
          if (matchesUser) {
            dbAttempts.push(loc);
          }
        }
      }
    }

    if (dbAttempts.length === 0) return [];

    // Filter to keep ONLY the latest result per quiz (excluding removed built-in quizzes)
    const latestAttempts = getLatestAttemptsPerQuiz(
      dbAttempts.filter(a => !REMOVED_BUILT_IN_QUIZ_IDS.includes(a.quiz_id))
    );

    // Fetch quiz titles and cover images for each attempt
    const quizIds = [...new Set(latestAttempts.map(a => a.quiz_id))];
    const quizMap = new Map<string, { title: string; cover_image_path: string | null }>(
      OLYMPIAD_BUILT_IN_QUIZZES.map(e => [e.quiz.id, { title: e.quiz.title, cover_image_path: null }])
    );

    if (quizIds.length > 0) {
      const { data: quizzes } = await supabase
        .from('quizzes')
        .select('id, title, cover_image_path')
        .in('id', quizIds);

      (quizzes || []).forEach(q => {
        quizMap.set(q.id, { title: q.title, cover_image_path: q.cover_image_path });
      });
    }

    return latestAttempts.map(a => {
      const qInfo = quizMap.get(a.quiz_id);
      return {
        ...a,
        percentage: Math.round(Number(a.percentage)),
        quiz_title: qInfo?.title || a.quiz_title || 'ისტორიული ქვიზი',
        quiz_cover_image_path: qInfo?.cover_image_path || a.quiz_cover_image_path || null
      };
    });
  } catch (err) {
    console.error('Error fetching user quiz attempts:', err);
    return getLatestAttemptsPerQuiz(getLocalAttempts());
  }
}

// Delete Quiz Attempt
export async function deleteQuizAttempt(attemptId: string): Promise<boolean> {
  removeLocalAttempt(attemptId);
  try {
    const { error } = await supabase
      .from('quiz_attempts')
      .delete()
      .eq('id', attemptId);

    if (error) {
      console.error('Error deleting quiz attempt from DB:', error);
    }
    return true;
  } catch (err) {
    console.error('Error in deleteQuizAttempt:', err);
    return true;
  }
}

// Fetch Quiz Questions with correct answer flags for Detailed Review Modal
export async function fetchQuizQuestionsWithAnswers(quizId: string): Promise<QuizQuestionItem[]> {
  try {
    // 1. Try secure RPC (works when column-level SELECT on quiz_answers.is_correct is revoked)
    const { data: rpcData, error: rpcErr } = await supabase.rpc('get_quiz_questions_with_answers', {
      p_quiz_id: quizId
    });
    if (!rpcErr && Array.isArray(rpcData) && rpcData.length > 0) {
      return hydrateQuestionsWithFallbackAnswers(quizId, rpcData as QuizQuestionItem[], false);
    }

    // 2. Fallback: single query with nested answers
    const { data: questionsData, error: qError } = await supabase
      .from('quiz_questions')
      .select('id, quiz_id, question_text, image_path, question_order, quiz_answers(id, question_id, answer_text, is_correct, answer_order)')
      .eq('quiz_id', quizId)
      .order('question_order', { ascending: true });

    if (qError || !questionsData || questionsData.length === 0) {
      return FALLBACK_QUESTIONS[quizId] || [];
    }

    const mapped = questionsData.map(q => {
      const rawAnswers: QuizAnswerItem[] = ((q as any).quiz_answers || []);
      const sortedAnswers = [...rawAnswers].sort((a, b) => (a.answer_order || 0) - (b.answer_order || 0));
      return {
        id: q.id,
        quiz_id: q.quiz_id,
        question_text: q.question_text,
        image_path: q.image_path,
        question_order: q.question_order,
        answers: sortedAnswers
      };
    });

    return hydrateQuestionsWithFallbackAnswers(quizId, mapped, false);
  } catch (err) {
    console.error('Error fetching questions with answers for review:', err);
    return FALLBACK_QUESTIONS[quizId] || [];
  }
}

// Fetch Leaderboard for a specific quiz (Best score per user/guest)
export async function fetchQuizLeaderboard(quizId: string): Promise<QuizLeaderboardItem[]> {
  try {
    // 1. Try View `quiz_leaderboard_best`
    const { data: viewData, error: viewError } = await supabase
      .from('quiz_leaderboard_best')
      .select('*')
      .eq('quiz_id', quizId)
      .limit(50);

    if (!viewError && viewData && viewData.length > 0) {
      return viewData;
    }

    // 2. Fallback query on `quiz_attempts`
    const { data: attemptsData, error: attemptsError } = await supabase
      .from('quiz_attempts')
      .select('*')
      .eq('quiz_id', quizId)
      .order('correct_answers', { ascending: false })
      .order('percentage', { ascending: false })
      .order('created_at', { ascending: true })
      .limit(100);

    if (!attemptsError && attemptsData && attemptsData.length > 0) {
      // Deduplicate to keep best score per guest/user
      const map = new Map<string, QuizLeaderboardItem>();
      for (const item of attemptsData) {
        const key = item.user_id ? `u_${item.user_id}` : `g_${(item.guest_name || '').toLowerCase().trim()}`;
        if (!map.has(key)) {
          map.set(key, item);
        }
      }
      return Array.from(map.values()).sort((a, b) => {
        if (b.correct_answers !== a.correct_answers) return b.correct_answers - a.correct_answers;
        if (b.percentage !== a.percentage) return b.percentage - a.percentage;
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      });
    }
  } catch (err) {
    console.error('Error fetching leaderboard from DB:', err);
  }

  // Fallback: only local attempts (no fake leaderboard data)
  const local = getLocalAttempts(quizId);
  if (local.length === 0) return [];

  const map = new Map<string, QuizLeaderboardItem>();
  for (const item of local) {
    const key = item.user_id ? `u_${item.user_id}` : `g_${(item.guest_name || '').toLowerCase().trim()}`;
    if (!map.has(key)) map.set(key, item);
  }

  return Array.from(map.values()).sort((a, b) => {
    if (b.correct_answers !== a.correct_answers) return b.correct_answers - a.correct_answers;
    if (b.percentage !== a.percentage) return b.percentage - a.percentage;
    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
  });
}

// =========================================================
// ADMIN API METHODS
// =========================================================

// Fetch all quizzes for Admin (Including drafts)
export async function fetchAllQuizzesAdmin(): Promise<QuizItem[]> {
  await ensureOlympiadQuizSeededInDb();
  try {
    const { data: quizzes, error } = await supabase
      .from('quizzes')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !quizzes) {
      return FALLBACK_QUIZZES;
    }

    // P1 FIX: one batch request for all question counts instead of N separate requests
    const quizIds = quizzes.map(q => q.id);
    const countMap = await fetchQuestionCountsForQuizIds(quizIds);

    const mapped = quizzes.map(q => ({
      ...q,
      question_count: countMap[q.id] || 0
    }));

    return mergeOlympiadQuizIntoList(mapped);
  } catch (err) {
    console.error('Error fetching admin quizzes:', err);
    return FALLBACK_QUIZZES;
  }
}

// Create or update Quiz (Admin)
export async function saveQuizAdmin(quizData: Partial<QuizItem>): Promise<QuizItem> {
  const payload = {
    title: quizData.title?.trim(),
    description: quizData.description?.trim() || null,
    cover_image_path: quizData.cover_image_path || null,
    status: quizData.status || 'draft',
    is_active: quizData.is_active !== undefined ? quizData.is_active : true,
    updated_at: new Date().toISOString()
  };

  if (quizData.id && !quizData.id.startsWith('quiz-')) {
    const { data, error } = await supabase
      .from('quizzes')
      .update(payload)
      .eq('id', quizData.id)
      .select()
      .single();

    if (error) throw new Error(`ქვიზის განახლება ვერ მოხერხდა: ${error.message}`);
    return data;
  } else {
    const { data, error } = await supabase
      .from('quizzes')
      .insert(payload)
      .select()
      .single();

    if (error) throw new Error(`ქვიზის შექმნა ვერ მოხერხდა: ${error.message}`);
    return data;
  }
}

// Delete Quiz (Admin - Cascade deletes questions, answers, attempts)
export async function deleteQuizAdmin(quizId: string): Promise<void> {
  const { error } = await supabase
    .from('quizzes')
    .delete()
    .eq('id', quizId);

  if (error) {
    throw new Error(`ქვიზის წაშლა ვერ მოხერხდა: ${error.message}`);
  }
}

// Fetch Questions for Admin (Includes is_correct)
export async function fetchQuizQuestionsAdmin(quizId: string): Promise<QuizQuestionItem[]> {
  try {
    // 1. Try secure RPC first
    const { data: rpcData, error: rpcErr } = await supabase.rpc('get_quiz_questions_with_answers', {
      p_quiz_id: quizId
    });
    if (!rpcErr && Array.isArray(rpcData) && rpcData.length > 0) {
      return hydrateQuestionsWithFallbackAnswers(quizId, rpcData as QuizQuestionItem[], false);
    }

    // 2. Fallback: single query with nested answers including is_correct
    const { data: questionsData, error: qError } = await supabase
      .from('quiz_questions')
      .select('*, quiz_answers(*)')
      .eq('quiz_id', quizId)
      .order('question_order', { ascending: true });

    if (qError || !questionsData || questionsData.length === 0) {
      return FALLBACK_QUESTIONS[quizId] || [];
    }

    const mapped = questionsData.map(q => {
      const rawAnswers: QuizAnswerItem[] = ((q as any).quiz_answers || []);
      const sortedAnswers = [...rawAnswers].sort((a, b) => (a.answer_order || 0) - (b.answer_order || 0));
      const { quiz_answers, ...rest } = q as any;
      return {
        ...rest,
        answers: sortedAnswers
      };
    });

    return hydrateQuestionsWithFallbackAnswers(quizId, mapped, false);
  } catch (err) {
    console.error('Error fetching admin quiz questions:', err);
    return FALLBACK_QUESTIONS[quizId] || [];
  }
}

// Save Question with its Answers (Admin)
export async function saveQuestionAdmin(
  quizId: string,
  question: Partial<QuizQuestionItem>,
  answers: { id?: string; answer_text: string; is_correct: boolean; answer_order: number }[]
): Promise<QuizQuestionItem> {
  if (answers.length < 4) {
    throw new Error('კითხვას უნდა ჰქონდეს მინიმუმ 4 სავარაუდო პასუხი');
  }

  const hasCorrect = answers.some(a => a.is_correct);
  if (!hasCorrect) {
    throw new Error('გთხოვთ მონიშნოთ 1 სწორი პასუხი');
  }

  const qPayload = {
    quiz_id: quizId,
    question_text: question.question_text?.trim(),
    image_path: question.image_path || null,
    question_order: question.question_order || 1,
    updated_at: new Date().toISOString()
  };

  let savedQId = question.id;

  if (savedQId && !savedQId.startsWith('q-')) {
    const { error } = await supabase
      .from('quiz_questions')
      .update(qPayload)
      .eq('id', savedQId);

    if (error) throw new Error(`კითხვის განახლება ვერ მოხერხდა: ${error.message}`);
  } else {
    const { data, error } = await supabase
      .from('quiz_questions')
      .insert(qPayload)
      .select()
      .single();

    if (error) throw new Error(`კითხვის შექმნა ვერ მოხერხდა: ${error.message}`);
    savedQId = data.id;
  }

  // Delete existing answers if updating and re-insert cleanly
  if (question.id && !question.id.startsWith('q-')) {
    await supabase
      .from('quiz_answers')
      .delete()
      .eq('question_id', savedQId);
  }

  // Insert answers (preserving existing answer IDs so historical user_answers references stay valid)
  const answersPayload = answers.map((ans, idx) => ({
    ...(ans.id && !ans.id.startsWith('ans-') && !ans.id.startsWith('temp-') ? { id: ans.id } : {}),
    question_id: savedQId,
    answer_text: ans.answer_text.trim(),
    is_correct: ans.is_correct,
    answer_order: ans.answer_order || idx + 1
  }));

  const { data: savedAnswers, error: ansError } = await supabase
    .from('quiz_answers')
    .insert(answersPayload)
    .select('id, question_id, answer_text, answer_order, created_at');

  if (ansError) throw new Error(`პასუხების შენახვა ვერ მოხერხდა: ${ansError.message}`);

  const mergedAnswers: QuizAnswerItem[] = (savedAnswers || []).map((sa, idx) => ({
    ...sa,
    is_correct: answersPayload[idx]?.is_correct ?? false
  }));

  return {
    id: savedQId!,
    quiz_id: quizId,
    question_text: qPayload.question_text!,
    image_path: qPayload.image_path,
    question_order: qPayload.question_order,
    answers: mergedAnswers
  };
}

// Delete Question (Admin)
export async function deleteQuestionAdmin(questionId: string): Promise<void> {
  const { error } = await supabase
    .from('quiz_questions')
    .delete()
    .eq('id', questionId);

  if (error) {
    throw new Error(`კითხვის წაშლა ვერ მოხერხდა: ${error.message}`);
  }
}
