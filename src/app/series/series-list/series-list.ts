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

  promedio!:number;

  series: Array<Serie> = [];

  link!:String;

  imagen!:String;

  sinopsis!:String;

  constructor(private SerieService: SerieService, private cdr: ChangeDetectorRef) {

  }

  getSeriesList(): Array<Serie> {
    this.SerieService.getSeries().subscribe((data) => {
      this.series = data;
      console.log(this.series);
      this.cdr.detectChanges();
    });
    return this.series;
  }

  calcularPromedio(series: Serie[]): void {
  let totalSeasons: number =0
  series.forEach((serie) => totalSeasons = (totalSeasons + serie.seasons));
  let average:number=totalSeasons/series.length;
  this.promedio=average;
  }

  showDetailSerie(serie:Serie):void{
    this.sinopsis= serie.sinopsis
    this.imagen=serie.imagen
    this.link=serie.link
    this.cdr.detectChanges();
  }

  ngOnInit() {
    this.series = this.getSeriesList();
    this.calcularPromedio(this.series);
  }
}
