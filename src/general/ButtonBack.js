import React from 'react';
import { Button } from 'semantic-ui-react';
import PropTypes from 'prop-types';
import { Link, useHistory } from 'react-router-dom';

const ButtonBack = ({ back, path }) => {
    let history = useHistory();

    return (
        // <Link to={path}>
            <Button className="back back__top" labelPosition='left' icon='left chevron' content={back} onClick={() => history.goBack()}/>
        // </Link>
    );
};

ButtonBack.propTypes = {
    back: PropTypes.string,
    path: PropTypes.any
};

export default ButtonBack;
