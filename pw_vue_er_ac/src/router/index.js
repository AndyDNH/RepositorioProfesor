import { createRouter, createWebHistory } from 'vue-router'
import { obtenerPaginasPermitidas } from "@/helpers/Autorizados";
import HomeView from '../views/HomeView.vue'
import ProfesorView from '../views/ProfesorView.vue'
import CrearProfesor from '../components/CrearProfesor.vue'
import Login from '../components/Login.vue'
import NoAutorizado from '../components/NoAutorizado.vue'

function estaAuntenticado() {
  let conf = localStorage.getItem('auth') === "true"
  return conf
}

const routes = [
  {
    path: '/home',
    name: 'home',
    component: HomeView,
    meta: {
      requiereAut: true
    }
  },
  {
    path: '/profesor',
    name: 'profesor',
    component: ProfesorView,
    meta: {
      requiereAut: true
    }
  },
  {
    path: '/crear',
    name: 'crear',
    component: CrearProfesor,
    meta: {
      requiereAut: true
    }
  },
  {
    path: '/login',
    name: 'login',
    component: Login
  },
  {
    path: '/prohibido',
    name: 'prohibido',
    component: NoAutorizado
  },
  {
    path: '/about',
    name: 'about',
    meta: {
      requiereAut: true
    },
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

// router.beforeEach((to, from, next) => {
//   if (to.meta.requiereAut) {
//     if (!estaAuntenticado) {
//       next('/login')
//     } else {
//       let rol = localStorage.getItem('rol')
//       let permitidos = obtenerPaginasPermitidas(rol)
//       if (permitidos.includes(to.path)) {
//         next()
//       } else {
//         next('/prohibido')
//       }
//     }
//   } else {
//     next()
//   }

// });


router.beforeEach((to, from, next) => {
  if (to.meta.requiereAut) {
    if (!estaAuntenticado()) {
      next('/login')
    } else {
      let rol = localStorage.getItem('rol');
      let paginas = obtenerPaginasPermitidas(rol);
      if (paginas.includes(to.path)) {
        next();
      } else {
        next('/prohibido')
      }
    }
  } else {
    next();
  }

});

export default router
