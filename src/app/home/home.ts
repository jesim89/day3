import { Component } from '@angular/core';
import { Carousel } from "../carousel/carousel";
import { Accodian } from "../accodian/accodian";

@Component({
  selector: 'app-home',
  imports: [Carousel, Accodian],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
