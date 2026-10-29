export interface ISeriesData {
  data: (number | null)[];
  label: string;
  color: string;
}

export interface ILineDiagram {
  labels: string[];
  seriesData: ISeriesData[];
  title?: string;
  subtitle?: string;
}

export type InfoCategoryItem = {
  label: string;
  value: number;
  color: string;
  darkColor: string;
};

export type MyComponentProps = {
  categoriesData: InfoCategoryItem[];
  title: string;
  text?: string;
};

export interface IBarChartItem {
  label: string;
  value: number;
  color?: string;
}
