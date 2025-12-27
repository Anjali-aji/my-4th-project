import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-products',
  imports: [CommonModule, RouterModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
//nammal ithil oru array declare akunn
export class Products {
  products:any[]=[]; //array declaration step
  constructor(private apiservice:Apiservice,private cdr:ChangeDetectorRef){}//auto matic class calling
  ngOnInit():void{//venda data call chyum athilott
    this.apiservice.getproduct().subscribe((data:any)=>{//product get akuum 
      this.products=data;// array ilotuu data kitum 
    })
  }
}
