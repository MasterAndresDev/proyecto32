<template>
  <!-- contenedor principal del contenido-->
  <v-container fluid>

    <v-row> <!-- Crea na fila.-->
      <v-col cols="12" md="4"> <!-- crea na columna detro de una fila-->


        <v-card class="pa-4" elevation="2"> <!-- tarjeta de contenido -->

          <v-card-title class="text-h5"> <!-- titulo de la carta-->

            Titulo del componente
          </v-card-title>
          <v-card-text> <!-- subtitulo de la carta-->

            Aqui va el contenido principal de tu componente hijo.
            Puedes incluir texto, formularios, tablas o cuarquier otro componente de Vuetify.
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="8">
        <v-card class="pa-4" elevation="2">
          <v-card-title class="text-h5">
            Seccion Derecha
          </v-card-title>
          <v-card-text>
            Esta es la parte principal del contenido, donde puede mostar text
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>