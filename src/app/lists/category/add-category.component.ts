import { Component } from '@angular/core';
import { error, loading, success } from 'src/app/data/data';
import { categoryCreateFormate } from '../data/data';
import { formBase } from 'src/app/data/class';
import { FormBuilder, Validators } from '@angular/forms';
import { DialogRef } from '@angular/cdk/dialog';
import { CategoryService } from '../services/category.service';

@Component({
  selector: 'app-add',
  templateUrl: '../pages/add.component.html',
  styleUrls: ['../styles/add.component.scss', '../../data/styles/form.scss'],
  animations: [error, success, loading],
})
export class AddCategoryComponent extends formBase {
  base = categoryCreateFormate;

  constructor(
    private fb:FormBuilder,
    private dialogRef: DialogRef,
    private categoryService: CategoryService
  ) {
    super('Add Category', );
  }

  data = {
    title: ['', [Validators.required, Validators.pattern(/\S/)]],
  }

  details = this.fb.group(this.data);

  onSubmit(){
    if (this.details.invalid) {
      this.trueError('Please enter a category name');
      return;
    }

    this.trueLoading();
    const title = (this.details.value.title || '').trim();
    this.categoryService.add({ ...this.details.value, title })
      .subscribe((res)=>{
        this.trueSuccess('Added Successfully');
        this.categoryService.pushList();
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
