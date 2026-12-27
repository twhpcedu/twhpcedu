export type MembershipPlan = {
  name: string;
  audience: string;
  admissionFeeLabel?: string;
  admissionFee: string;
  annualFee: string;
  note: string;
};

// Fees and eligibility follow Article 7 of the association charter:
// https://docs.google.com/document/d/14TKwvQluS4JpZKUKo5jzV4Cu19qkemF_taDxqi4ckkU/edit?usp=sharing
export const membershipPlans: MembershipPlan[] = [
  {
    name: '個人會員',
    audience: '年滿 18 歲、贊同協會宗旨的個人',
    admissionFee: 'NT$ 1,000',
    annualFee: 'NT$ 1,000／年',
    note: '入會時繳納入會費；隔年起每年 3 月繳納常年會費。每年 7 月 1 日後入會者，入會費折半。',
  },
  {
    name: '團體會員',
    audience: '贊同協會宗旨的機構或團體，可推派 1–2 位代表',
    admissionFee: 'NT$ 2,000',
    annualFee: 'NT$ 2,000／年',
    note: '入會時繳納入會費；常年會費為 NT$ 2,000。每年 7 月 1 日後入會者，入會費折半。',
  },
  {
    name: '學生會員',
    audience: '18 歲以下學生',
    admissionFee: '免入會費',
    annualFee: 'NT$ 500／年',
    note: '免繳入會費；加入隔年起每年 3 月繳納常年會費。',
  },
  {
    name: '永久會員',
    audience: '個人會員一次繳清會費',
    admissionFeeLabel: '一次繳清',
    admissionFee: 'NT$ 10,000',
    annualFee: '免常年會費',
    note: '個人會員一次繳清新臺幣一萬元整，即為永久會員。',
  },
];

export const sponsoringMembership = {
  name: '贊助會員',
  description:
    '贊同協會宗旨並贊助經費、資源或勞務的個人或團體，經理事會審查通過後取得資格，有效期間一年；會員權利依個別簽署的協議訂定，費用與合作方式請洽協會。',
};

export const membershipSteps = [
  {
    title: '填寫入會申請表',
    description: '透過線上表單提供基本資料；團體或贊助會員可來信洽詢申請方式。',
  },
  {
    title: '會員資格審查',
    description: '由理事會依章程審查申請資料與會員類別。',
  },
  {
    title: '繳納會費',
    description: '依會員類別與章程繳納應繳費用；學生會員免入會費，贊助會員請洽協會。',
  },
  {
    title: '正式成為會員',
    description: '依各會員類別完成章程所定手續後取得會員資格。',
  },
];
