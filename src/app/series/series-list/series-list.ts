import { Component, OnInit } from '@angular/core';
import { SerieService } from '../serie.service';
import { dataSeries } from '../dataSeries';
import { Serie } from '../serie';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-series-list',
  standalone: false,
  templateUrl: './series-list.html',
  styleUrl: './series-list.css',
})
export class SeriesList implements OnInit{
  constructor(private SerieService: SerieService, private cdr: ChangeDetectorRef) {

  }

  series: Array<Serie> = [];

  

  getSeriesList(): Array<Serie> {
    this.SerieService.getSeries().subscribe((data) => {
      this.series = data;
      this.calcularPromedio(this.series);
      console.log(this.series);

      this.cdr.detectChanges();
    });
    return this.series;
  }

  ngOnInit() {
    this.series = this.getSeriesList();
    this.calcularPromedio(this.series);
  }
  calcularPromedio(series: Serie[]): number {
  let totalSeasons: number =0
  series.forEach((serie) => totalSeasons = (totalSeasons + serie.seasons));
  return totalSeasons/series.length;
  }
}
