import React, { Component } from 'react'
import Global from '../Global';
import axios from 'axios';
import Jugadores from './Jugadores';

export default class Buscador extends Component {
    cajaJugador = React.createRef();
    selectEquipo = React.createRef();

    url = Global.apiJugadores

    state = {
        equipos: [],
        jugadorSeleccionado: ""

    }

    loadEquipos = () => {
        let request = "api/equipos";
        axios.get(this.url + request).then(response => {
            this.setState({
                equipos: response.data
            })
        })
    }
    componentDidMount = () => {
        this.loadEquipos();
    }


    equiposSeleccionado = (event) => {
        event.preventDefault();
        var equipo = this.selectEquipo.current.value;
        console.log(equipo);
        this.setState({
            equiposeleccionado: equipo
        })
    }

    filtrarPorNombre = (event) => {
        event.preventDefault();
        let nombreJugador = this.cajaJugador.current.value;
        let request = "api/Jugadores/BuscarJugadores/" + nombreJugador;
        axios.get(this.url + request).then(response => {
            this.setState({
                jugadorSeleccionado: response.data
            })
        })
    }
    render() {
    return (
      <div>
        <h1 style={{color: "blue"}}>Buscar jugadores</h1>
        <form>
            <label>Nombre de jugador</label><br/>
            <input type="text" ref={this.cajaJugador}/><br/>
            <button type="button" onClick={this.filtrarPorNombre}>
                Buscar jugadores nombre</button><br/>
            <label>Seleccione equipo</label><br/>
            <select ref={this.selectEquipo}>
                {
                    this.state.equipos.map((equipos, index) =>{
                        return (
                            <option key={index} value={equipos.idEquipo}>
                                {equipos.nombre}
                            </option>
                        )
                    })
                }
            </select><br/>
            <button type="button" onClick={this.equiposSeleccionado}>Buscar jugadores equipo</button>
            {
                this.state.equiposeleccionado &&
                <Jugadores idEquipo={this.state.equiposeleccionado} />
            }
            {
                this.state.jugadorSeleccionado &&
                <Jugadores jugadorEncontrado={this.state.jugadorSeleccionado} />
            }
        </form>
      </div>
    )
  }
}
