<template>
  <div class="Home">


    <v-text-field v-model="nuevoTituloTarea" @click:append="agregarTarea()" @keyup.enter="agregarTarea()" class="pa-3"
      outlined label="Nueva Tarea" append-icon="mdi-plus" hide-details clearable></v-text-field>

    <!-- Lista de tareas -->
    <!-- flat: elimina la sombra de la lista -->
    <v-list flat>
      <!-- Encabezado de la lista -->
      <v-subheader>Habitos</v-subheader>

      <!-- Bucle que itera sobre cada tarea en el array tareas -->
      <!-- :key: identificador único para cada elemento (necesario en Vue) -->
      <div v-for="tarea in tareas" :key="tarea.id">


        <v-list-item v-if="tareaEditandoId !== tarea.id" @click="tareaHecho(tarea.id)"
          :class="{ 'red--text text--lighten-2': tarea.hecho }">
          <template v-slot:default>
            <!-- Sección del checkbox -->
            <v-list-item-action>

              <v-checkbox :input-value="tarea.hecho" color="primary"></v-checkbox>
            </v-list-item-action>

            <!-- Contenido principal del item (título de la tarea) -->
            <!-- :class: aplica color azul claro si la tarea está hecha -->
            <v-list-item-content :class="{ 'blue--text text--lighten-2': tarea.hecho }">
              <!-- Título de la tarea -->
              <v-list-item-title>{{ tarea.titulo }}</v-list-item-title>
            </v-list-item-content>

            <!-- Botones de acción (editar y borrar) -->
            <v-list-item-action>

              <v-btn icon @click.stop="activarEdicion(tarea)">
                <v-icon color="blue lighten-1">mdi-pencil</v-icon>
              </v-btn>

              <!-- Botón para borrar -->
              <!-- @click.stop: ejecuta borrarTarea y detiene la propagación del evento -->
              <v-btn icon @click.stop="borrarTarea(tarea.id)">
                <v-icon color="red lighten-1">mdi-delete</v-icon>
              </v-btn>
            </v-list-item-action>
          </template>
        </v-list-item>

        <!-- MODO DE EDICIÓN -->
        <!-- Se muestra cuando SE ESTÁ editando esta tarea específica -->
        <!-- v-else: se muestra cuando la condición del v-if anterior es falsa -->
        <v-list-item v-else>
          <!-- Contenido del campo de edición -->
          <v-list-item-content>

            <v-text-field v-model="tituloEditando" @keyup.enter="guardarEdicion(tarea.id)"
              @keyup.esc="cancelarEdicion()" outlined dense autofocus hide-details></v-text-field>
          </v-list-item-content>

          <!-- Botones de acción en modo edición -->
          <v-list-item-action>
            <!-- Botón para guardar cambios -->
            <!-- @click.stop: guarda los cambios y detiene la propagación -->
            <v-btn icon @click.stop="guardarEdicion(tarea.id)">
              <v-icon color="green lighten-1">mdi-check</v-icon>
            </v-btn>

            <!-- Botón para cancelar edición -->
            <!-- @click.stop: cancela y detiene la propagación -->
            <v-btn icon @click.stop="cancelarEdicion()">
              <v-icon color="red lighten-1">mdi-close</v-icon>
            </v-btn>
          </v-list-item-action>
        </v-list-item>
      </div>
    </v-list>

  </div>
</template>

<script>
import { app } from "../firebaseConfig";
import { getFirestore, collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";
const db = getFirestore(app);

export default {
  name: 'Home',
  data() {
    return {
      nuevoTituloTarea: '',
      tareas: [],
      tareaEditandoId: null,
      tituloEditando: ''
    }
  },
  methods: {
    // Leer tareas desde Firestore
    async cargarTareas() {
      const querySnapshot = await getDocs(collection(db, "tareas"));
      this.tareas = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    },

    // Agregar nueva tarea a Firestore
    async agregarTarea() {
      if (!this.nuevoTituloTarea.trim()) {
        alert("Por favor ingresa un título para la tarea");
        return;
      }
      await addDoc(collection(db, "tareas"), {
        titulo: this.nuevoTituloTarea,
        hecho: false
      });
      this.nuevoTituloTarea = '';
      this.cargarTareas();
    },

    // Marcar o desmarcar una tarea como hecha en Firestore
    async tareaHecho(id) {
      const tarea = this.tareas.find(t => t.id === id);
      if (tarea) {
        await updateDoc(doc(db, "tareas", id), {
          hecho: !tarea.hecho
        });
        this.cargarTareas();
      }
    },

    // Eliminar una tarea de Firestore
    async borrarTarea(id) {
      if (confirm("¿Deseas eliminar el registro?")) {
        await deleteDoc(doc(db, "tareas", id));
        this.cargarTareas();
      }
    },

    // Activar el modo edicion
    activarEdicion(tarea) {
      this.tareaEditandoId = tarea.id;
      this.tituloEditando = tarea.titulo;
    },

    // Guardar edición de tarea en Firestore
    async guardarEdicion(id) {
      if (!this.tituloEditando.trim()) {
        alert("El título no puede estar vacío");
        return;
      }
      await updateDoc(doc(db, "tareas", id), {
        titulo: this.tituloEditando
      });
      alert("Hábito actualizado: " + this.tituloEditando);
      this.cancelarEdicion();
      this.cargarTareas();
    },

    // Cancelar edición
    cancelarEdicion() {
      this.tareaEditandoId = null;
      this.tituloEditando = '';
    }
  },
  mounted() {
    this.cargarTareas();
  }
}

</script>