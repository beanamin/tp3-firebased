import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BlogServiceService {

  constructor() { }

  getBlogs() {
    return [
      {id: 1, title: 'First Blog Post', content: 'This is the content of the first blog post.'},
      {id: 2, title: 'Second Blog Post', content: 'This is the content of the second blog post.'},
    ];
  }
}
