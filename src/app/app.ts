import { Component, ViewChild } from '@angular/core';
import { Card } from './common/card/card/card';
import { Navbar } from './common/navbar/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [Card, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  @ViewChild('temp') temp: any;

  count = 0;

  mybtn(): void {
    console.log(this.temp);
  }

  myfun(event: any): void {
    console.log(event);
    this.count++;
  }

  data: any = [
    {
      imgUrl: 'https://picsum.photos/300/300?random=1',
      ProductName: 'Wireless Headphones',
      price: '$2,499',
    },
    {
      imgUrl: 'https://picsum.photos/300/300?random=2',
      ProductName: 'Smart Watch',
      price: '$3,999',
    },
    {
      imgUrl: 'https://picsum.photos/300/300?random=3',
      ProductName: 'Bluetooth Speaker',
      price: '$1,999',
    },
    {
      imgUrl: 'https://picsum.photos/300/300?random=4',
      ProductName: 'Gaming Mouse',
      price: '$79.99',
    },
    {
      imgUrl: 'https://picsum.photos/300/300?random=5',
      ProductName: 'Mechanical Keyboard',
      price: '$29.99',
    },
    {
      imgUrl: 'https://picsum.photos/300/300?random=6',
      ProductName: 'Laptop Backpack',
      price: '$699.99',
    },
    {
      imgUrl: 'https://picsum.photos/300/300?random=7',
      ProductName: 'Portable Charger',
      price: '$19.99',
    },
    {
      imgUrl: 'https://picsum.photos/300/300?random=8',
      ProductName: 'Portable SSD',
      price: '$99.99',
    },
    {
      imgUrl: 'https://picsum.photos/300/300?random=9',
      ProductName: 'Noise-Cancelling Earphones',
      price: '$149.99',
    },
    {
      imgUrl: 'https://picsum.photos/300/300?random=10',
      ProductName: '4K Webcam',
      price: '$199.99',
    },
  ];
}
