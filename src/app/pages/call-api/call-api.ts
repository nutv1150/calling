import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';
import { TripGetResponse } from '../../model/trip_get_res';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { Trip } from '../../services/api/trip';
@Component({
  selector: 'app-call-api',
  standalone: true,
  imports: [ CommonModule, MatButtonModule, HttpClientModule,MatFormFieldModule,MatInputModule,FormsModule],
  templateUrl: './call-api.html',
  styleUrl: './call-api.scss',
})
export class CallApi {
  constructor(private http: HttpClient, private tripService : Trip) {}
  trips : TripGetResponse[] = [];

  async callApi() {
    // const url = 'http://localhost:13000/trip';
    // let data = await lastValueFrom(this.http.get(url));
    // this.trips = data as TripGetResponse[];
    this.trips = await this.tripService.getTrip()
    console.log(this.trips);
    console.log(this.trips[0].name);
    console.log('Call Completed');
  }
      async findOne(input: HTMLInputElement) {
    // console.log(input.value);
    // const url = `http://localhost:3000/trip/${input.value}`;
    // let data = await lastValueFrom(this.http.get(url));
    // this.trips = [data as TripGetResponse];
    this.trips = [await this.tripService.
	    getOneTrip(+input.value) as TripGetResponse];
    console.log(this.trips);
    console.log(this.trips[0].name);
    console.log('Call Completed');
  }
      async findName(input: HTMLInputElement) {
    console.log(input.value);
    // const url = 'http://localhost:3000/trip';
    // let data = await lastValueFrom(this.http.get(url));
    // const trips = data as TripGetResponse[];
    
    const trips = await this.tripService.getTripByName(input.value);
    this.trips = trips.filter(trip =>
      trip.name.toLowerCase().includes(input.value.toLowerCase())
    );
    console.log(this.trips);
    if (this.trips.length > 0) {
      console.log(this.trips[0].name);
    }
    console.log('Call Completed');
  }
}