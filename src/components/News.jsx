import React, { Component } from "react";
import NewsItems from "./NewsItems";
import PropTypes from 'prop-types'
import Spinner from "./Spinner";


export default class News extends Component {

  articles=[]

  static defaultProps = {
      country:"in",
      language:"en",
      pageSize:6,
      category:"technology"
  }

  static propTypes ={
    // country:PropTypes.string.isRequired,
    // language:PropTypes.string.isRequired,
    pageSize:PropTypes.number.isRequired,
    // category:PropTypes.string.isRequired

  }


  constructor(prop){
    super();
    console.log("i am a constructor");
    this.state = {
      articles : [],
      loading : false,
      page:0,
      totalResults:0,

    };
  }

  async componentDidMount(){
    let url = `https://newsapi.org/v2/everything?q=keyword&apiKey=a33ddb47769f440d93e7c61d881451cf&page=${this.state.page+1}&pageSize=${this.props.pageSize}`;
    {
      this.setState({loading:true})
    }
    let data = await fetch(url)
    let parsedData = await data.json();

    this.setState({
      articles : parsedData.articles,
      totalResults : parsedData.totalResults,
      loading : false
    });

  }


    handleNext =async()=>{

      {
      this.setState({loading:true})
    }
        let url = `https://newsapi.org/v2/everything?q=keyword&apiKey=a33ddb47769f440d93e7c61d881451cf&page=${this.state.page+1}&pageSize=${this.props.pageSize}`;

    let data = await fetch(url)
    let parsedData = await data.json();

    this.setState({
      page:this.state.page+1,
      articles : parsedData.articles,
      loading : false
    });
    }


    handlePrev =async()=>{
      {
      this.setState({loading:true})
    }
        let url = `https://newsapi.org/v2/everything?q=keyword&apiKey=a33ddb47769f440d93e7c61d881451cf&page=${this.state.page+1}&pageSize=${this.props.pageSize}`

    let data = await fetch(url)
    let parsedData = await data.json();

    this.setState({
      page:this.state.page-1,
      articles : parsedData.articles,
      loading : false
    });
    }



  render() {
    return (
      <>
        <h1 className="text-center text-danger">Live News</h1>
        <div className="container">
           <div className="row"> 
            <div className="text-center">
              {this.state.loading && <Spinner />}
            </div>
            
             {this.state.articles.map((element)=>{
              return (
                <div className="col-md-4"  Key={element.url} >
                 
                  <NewsItems
                    title={element.title}
                    description={element.description}
                    author={element.author}
                    url={element.urlToImage}
                    LinkUrl={element.url}
                    content={element.content}
                    date={element.publishedAt}
                    category={element.category} 
                    source={element.source.name}              
                  />
                </div>
              );
            })}

            
           </div>
          <br/>
            <div className="d-grid gap-2 d-md-flex justify-content-md-end">
              <button className="btn btn-danger me-md-2" type="button" onClick={this.handlePrev} disabled={this.state.page<=1}>&laquo;Prev</button>
              <button className="btn btn-danger" type="button" onClick={this.handleNext}>Next &raquo;</button>
            </div>
            <br />





        </div>
      </>
    );
  }
}
