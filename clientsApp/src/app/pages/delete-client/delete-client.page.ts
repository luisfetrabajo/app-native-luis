import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { Client } from 'src/app/interfaces/client.interface';
import { ActivatedRoute, Router } from '@angular/router';
import { Clients } from 'src/app/services/clients';

@Component({
  selector: 'app-delete-client',
  templateUrl: './delete-client.page.html',
  styleUrls: ['./delete-client.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})
export class DeleteClientPage implements OnInit {
  id: number = 0;
  client: Client = {
    name: '',
    email: '',
    phone: '',
  };

  constructor(
    private route: ActivatedRoute,
    private service: Clients,
    private router: Router,
  ) {}

  ngOnInit() {
    this.loadClient();
  }
  async loadClient() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.client = await this.service.getClient(this.id);
  }
 
  async delete(id: number) {
    if (confirm('¿Eliminar cliente?')) {
      await this.service.deleteClient(id);
      this.router.navigate(['/clients']);
      //this.clients = await this.service.getClients();
    }
  }
}
