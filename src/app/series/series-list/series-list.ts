import { Component, OnInit } from '@angular/core';
import { SerieService } from '../serie.service';
import { dataSeries } from '../dataSeries';
import { Serie } from '../serie';

@Component({
  selector: 'app-series-list',
  standalone: false,
  templateUrl: './series-list.html',
  styleUrl: './series-list.css',
})
export class SeriesList implements OnInit{
  constructor(private SerieService: SerieService) {}

  series: Array<Serie> = [];

  //constructor() {}

  getSeriesList(): Array<Serie> {
    this.SerieService.getSeries().subscribe((data) => {
      this.series = data;
      this.calcularPromedio(this.series);
    });
    return this.series;
  }

  ngOnInit() {
    this.series = this.getSeriesList();
  }
  calcularPromedio(series: Serie[]): number {
  let totalSeasons: number =0
  series.forEach((serie) => totalSeasons = (totalSeasons + serie.seasons));
  return totalSeasons/series.length;
  }
}
