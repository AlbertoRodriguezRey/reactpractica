import React, { Component } from 'react'
import Global from '../Global';
import axios from 'axios';

export default class Jugadores extends Component {
    url = Global.apiJugadores

    state ={
        jugadores : [],
        jugadorSeleccionado: ""
    }
    
    loadJugadores = () => {
        let request = "api/Jugadores/JugadoresEquipos/" + this.props.idEquipo;
        axios.get(this.url + request).then(response => {
            this.setState({
                jugadores: response.data
            })
        })
    }

    loadJugadoresPorNombre = () => {
        let request = "api/Jugadores/BuscarJugadores/" + this.props.nombre;
        axios.get(this.url + request).then(response => {
            this.setState({
                jugadorSeleccionado: response.data
            })
        })
    }

    componentDidMount = () => {
        if (this.props.idEquipo) {
            this.loadJugadores();
        }
        if (this.props.jugadorEncontrado) {
            this.setState({
                jugadores: this.props.jugadorEncontrado
            });
        }
    }

    componentDidUpdate = (oldProps) => {
        if (oldProps.idEquipo !== this.props.idEquipo && this.props.idEquipo) {
            this.loadJugadores();
        }
        if (oldProps.jugadorEncontrado !== this.props.jugadorEncontrado && this.props.jugadorEncontrado) {
            this.setState({
                jugadores: this.props.jugadorEncontrado
            });
        }
    }
    render() {
    return (
      <div>
            <table>
                <thead>
                    <tr>
                        <th>Imagen</th>
                        <th>Nombre</th>
                        <th>Posición</th>
                        <th>Pais</th>
                    </tr>
                </thead>
                <tbody>
                    {
                    this.state.jugadores.map((jugador, index) => {
                        return (
                            <tr key={index}>
                                <td>
                                    <img src={jugador.imagen} alt={jugador.nombre} width="50px" />
                                </td>
                                <td>{jugador.nombre}</td>
                                <td>{jugador.posicion}</td>
                                <td>{jugador.pais}</td>
                            </tr>
                        )
                    })
                    }
                    </tbody>
            </table>
      </div>
    )
  }
}
