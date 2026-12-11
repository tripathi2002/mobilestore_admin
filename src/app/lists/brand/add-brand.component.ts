import { Component } from '@angular/core';
import { formBase } from 'src/app/data/class';
import { error, loading, success } from 'src/app/data/data';
import { brandCreateFormate } from '../data/data';
import { FormBuilder, Validators } from '@angular/forms';
import { DialogRef } from '@angular/cdk/dialog';
import { BrandService } from '../services/brand.service';

@Component({
  selector: 'app-add-brand',
  templateUrl: '../pages/add.component.html',
  styleUrls: ['../styles/add.component.scss', '../../data/styles/form.scss'],
  animations: [error, success, loading],
})
export class AddBrandComponent extends formBase{
  base = brandCreateFormate;

  constructor(
    private fb:FormBuilder,
    private dialogRef: DialogRef,
    private bs:BrandService 
  ){
    super('Add Brand');
  }

  data = {
    title: ['', [Validators.required, Validators.pattern(/\S/)]],
  }

  details = this.fb.group(this.data);

  onSubmit(){
    if (this.details.invalid) {
      this.trueError('Please enter a brand name');
      return;
    }

    this.trueLoading();
    const title = (this.details.value.title || '').trim();
    this.bs.add({ ...this.details.value, title })
      .subscribe((res)=>{
        console.log(res);
        this.trueSuccess('Added Successfully');
        this.bs.pushList();
        setTimeout(function(){
          this.dialogRef.close();
        }.bind(this), 2000)
      },(err)=>{
        this.trueError(err?.error?.message || 'Something went wrong, please try again');
        console.log(err);
      }, ()=>{
        this.details =  this.fb.group(this.data);
      })
    }
    
  onClose(){
    this.dialogRef.close();
  }
}
