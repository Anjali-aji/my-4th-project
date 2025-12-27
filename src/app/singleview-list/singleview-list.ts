import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Apiservice } from '../apiservice';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-singleview-list',
  imports: [CommonModule],
  templateUrl: './singleview-list.html',
  styleUrl: './singleview-list.css',
})
export class SingleviewList implements OnInit {

  //declare an array
  singleproduct:any;
  //create constructure and object
  constructor(private route:ActivatedRoute,private apiservice:Apiservice,private cdr:ChangeDetectorRef){
    
  }
  ngOnInit(): void {
    //parameter mapping
    const productid = this.route.snapshot.paramMap.get('titileid');
    if(productid){
      this.apiservice.getsingleproducts(productid).subscribe((data)=>{
        this.singleproduct = data;
        console.log(data);
        this.cdr.detectChanges();
      });
    }
  }
}