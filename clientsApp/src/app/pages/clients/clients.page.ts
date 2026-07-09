import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { Clients } from 'src/app/services/clients';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-clients',
  templateUrl: './clients.page.html',
  styleUrls: ['./clients.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    RouterLink
  ],
})
export class ClientsPage implements OnInit {
  clients: any[] = [];

  constructor(private service: Clients, ) {}

  ngOnInit() {}
  async ionViewWillEnter() {
    this.clients = await this.service.getClients();
  }
  async delete(id: number) {
    if (confirm('¿Eliminar cliente?')) {
      await this.service.deleteClient(id);
      //this.router.navigate(['/clients']); 
    }
  }
} // cierra la clase
