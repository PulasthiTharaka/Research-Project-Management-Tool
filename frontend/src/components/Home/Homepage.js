import bannerImg from 'url:../../../public/images/banner.png';
import systemImg from 'url:../../../public/images/system.jpg';
import netImg from 'url:../../../public/images/net.jpg';
import softwareImg from 'url:../../../public/images/software.jpg';
import React from 'react'
import Intro from './Intro/Intro'
import './Homepage.css'


import { useHistory } from 'react-router-dom';

function Homepage() {

    const history = useHistory()

    
    return (
        <div>

<img className="banner" src={bannerImg} style={{width:1798,height:660,marginTop:-5}}/>
        <div className="container">
            
            
           
            <Intro/>      

            <div className="row my-4">
                <div className="col-5">
                </div>                 
            </div>

            <div className="row">
                <div className="div_slides">
                    <br/> <br/>

                    <div className="slidershow1 middle1">
                        <div className="slides">
                            <div class="slide s1">
                                <div className="container2">
                                    <img
                                        src={systemImg}
                                        alt="Avatar"
                                        className="image"
                                    />
                                    <div className="overlay">
                                        <div className="text" align="center">BSc (Hons) in Information Technology
Specialising in Information Systems Engineering</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>


                    <div className="slidershow2 middle2">
                        <div className="slides">
                            <div class="slide s1">
                                <div className="container2">
                                    <img
                                        src={netImg}
                                        alt="Avatar"
                                        className="image"
                                    />
                                    <div className="overlay">
                                        <div className="text">BSc (Hons) in Information Technology
Specialising in Computer Systems & Network Engineering</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>


                    <div className="slidershow3 middle3">
                        <div className="slides">
                            <div class="slide s1">
                                <div className="container2">
                                    <img
                                        src={softwareImg}
                                        alt="Avatar"
                                        className="image"
                                    />
                                    <div className="overlay">
                                        <div className="text">BSc (Hons) in Information Technology
Specialising in Software Engineering</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <p style={{fontSize:20}}>
                            The SLIIT Faculty of Computing is equipped with a range of courses specialising in various arms of the IT sector. Students are able to choose a path that is most in line with their requirements, allowing them to pursue substantial careers in their selected field.

Combined with an in-house lecturer panel, expansive computer laboratories and hands-on learning, SLIIT provides its Faculty of Computing students with the ideal environment to develop their computing skills.

Our computing degrees are awarded by SLIIT as approved by the University Grants Commission. Our computing degrees are awarded by SLIIT as approved by the University Grants Commission. The institute is also a Member of the Association of Commonwealth Universities and International Association of Universities (IAU).

Students have the option of studying the Curtin University Offshore programmers in Sri Lanka right here at SLIIT. Students can also complete their degree at one of SLIIT’s partner universities in UK, USA, Canada and Australia.
                            </p>
        </div>
        </div>
    )
}

export default Homepage