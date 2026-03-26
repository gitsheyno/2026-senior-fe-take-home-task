export type TripSummaryData = {
  title: string;
  subtitle: string;
  image: {
    src: string;
    alt: string;
  };
  dates: {
    label: string;
    start: string;
    end: string;
  };
  location: string;
};
