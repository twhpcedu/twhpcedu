export type ConfirmedPartner = {
  name: string;
  href?: string;
};

// Only publish organizations with a current, publicly verifiable partnership.
// The official website's partner list is hidden, so no names are shown here yet.
export const confirmedPartners: ConfirmedPartner[] = [];
